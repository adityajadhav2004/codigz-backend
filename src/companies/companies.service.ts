import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Company } from './entities/company.entity';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class CompaniesService {
    constructor(
        @InjectRepository(Company)
        private companiesRepo: Repository<Company>,
    ) { }

    async findAll(query: PaginationDto) {
        const { page = 1, limit = 10, search, sortBy = 'createdAt', sortOrder = 'DESC' } = query;
        const where: any = {};
        if (search) {
            where.name = Like(`%${search}%`);
        }

        const [data, total] = await this.companiesRepo.findAndCount({
            where,
            order: { [sortBy]: sortOrder },
            skip: (page - 1) * limit,
            take: limit,
        });

        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    async findOne(id: string) {
        const company = await this.companiesRepo.findOne({
            where: { id },
            relations: ['contacts'],
        });
        if (!company) throw new NotFoundException('Company not found');
        return company;
    }

    async findByName(name: string) {
        return this.companiesRepo.findOne({ where: { name } });
    }

    async create(dto: CreateCompanyDto) {
        const company = this.companiesRepo.create(dto);
        return this.companiesRepo.save(company);
    }

    async update(id: string, dto: UpdateCompanyDto) {
        const company = await this.findOne(id);
        Object.assign(company, dto);
        return this.companiesRepo.save(company);
    }

    async remove(id: string) {
        const company = await this.findOne(id);
        return this.companiesRepo.remove(company);
    }
}
