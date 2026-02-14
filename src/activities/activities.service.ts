import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Activity } from './entities/activity.entity';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class ActivitiesService {
    constructor(
        @InjectRepository(Activity)
        private activitiesRepo: Repository<Activity>,
    ) { }

    async findAll(query: PaginationDto, user?: any) {
        const { page = 1, limit = 10, sortBy = 'scheduledAt', sortOrder = 'DESC' } = query;

        const where: any = {};
        if (user && user.role?.name === 'Sales Agent') {
            where.assigned_user_id = user.id;
        }

        const [data, total] = await this.activitiesRepo.findAndCount({
            where,
            relations: ['assignedUser'],
            order: { [sortBy]: sortOrder },
            skip: (page - 1) * limit,
            take: limit,
        });

        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    async findOne(id: string, user?: any) {
        const activity = await this.activitiesRepo.findOne({
            where: { id },
            relations: ['assignedUser'],
        });
        if (!activity) throw new NotFoundException('Activity not found');

        if (user && user.role?.name === 'Sales Agent' && activity.assigned_user_id !== user.id) {
            throw new NotFoundException('Activity not found or access denied');
        }

        return activity;
    }

    async findByEntity(entityType: string, entityId: string, user?: any) {
        const where: any = { relatedEntityType: entityType, relatedEntityId: entityId };

        if (user && user.role?.name === 'Sales Agent') {
            where.assigned_user_id = user.id;
        }

        return this.activitiesRepo.find({
            where,
            relations: ['assignedUser'],
            order: { scheduledAt: 'ASC' },
        });
    }

    async create(dto: CreateActivityDto, user?: any) {
        if (user && user.role?.name === 'Sales Agent') {
            dto.assigned_user_id = user.id;
        }
        const activity = this.activitiesRepo.create(dto);
        return this.activitiesRepo.save(activity);
    }

    async update(id: string, dto: UpdateActivityDto, user?: any) {
        const activity = await this.findOne(id, user);

        // Prevent Sales Agents from reassigning activities
        if (user && user.role?.name === 'Sales Agent' && dto.assigned_user_id && dto.assigned_user_id !== user.id) {
            throw new BadRequestException('You cannot reassign activities');
        }

        if (dto.assigned_user_id !== undefined) {
            activity.assignedUser = null;
        }

        Object.assign(activity, dto);
        return this.activitiesRepo.save(activity);
    }

    async remove(id: string, user?: any) {
        const activity = await this.findOne(id, user);
        return this.activitiesRepo.remove(activity);
    }
}
