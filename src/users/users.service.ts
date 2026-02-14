import {
    Injectable,
    ConflictException,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepo: Repository<User>,
    ) { }

    async findAll(query: PaginationDto) {
        const { page = 1, limit = 10, search, sortBy = 'createdAt', sortOrder = 'DESC' } = query;

        const where: any = {};
        if (search) {
            where.firstName = Like(`%${search}%`);
        }

        const [data, total] = await this.usersRepo.findAndCount({
            where,
            relations: ['role'],
            order: { [sortBy]: sortOrder },
            skip: (page - 1) * limit,
            take: limit,
        });

        return {
            data,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }

    async findOne(id: string) {
        const user = await this.usersRepo.findOne({
            where: { id },
            relations: ['role'],
        });
        if (!user) throw new NotFoundException('User not found');
        return user;
    }

    async findByEmail(email: string) {
        return this.usersRepo.findOne({
            where: { email },
            relations: ['role'],
        });
    }

    async create(dto: CreateUserDto) {
        const existing = await this.findByEmail(dto.email);
        if (existing) throw new ConflictException('Email already exists');

        // Sanitize role_id (convert empty string to null)
        if (dto.role_id === '') {
            dto.role_id = null;
        }

        const hashedPassword = await bcrypt.hash(dto.password, 10);
        const user = this.usersRepo.create({
            ...dto,
            password: hashedPassword,
        });

        return this.usersRepo.save(user);
    }

    async update(id: string, dto: UpdateUserDto) {
        const user = await this.findOne(id);

        // Sanitize role_id
        if (dto.role_id === '') {
            dto.role_id = null;
        }

        Object.assign(user, dto);
        return this.usersRepo.save(user);
    }

    async remove(id: string) {
        const user = await this.findOne(id);
        return this.usersRepo.remove(user);
    }

    async updateRefreshToken(userId: string, refreshToken: string | null) {
        const hashed = refreshToken ? await bcrypt.hash(refreshToken, 10) : null;
        await this.usersRepo.update(userId, { refreshToken: hashed } as any);
    }
}
