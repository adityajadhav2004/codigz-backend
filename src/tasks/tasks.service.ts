import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class TasksService {
    constructor(
        @InjectRepository(Task)
        private tasksRepo: Repository<Task>,
    ) { }

    async findAll(query: PaginationDto & { status?: string; priority?: string }, user?: any) {
        const { page = 1, limit = 10, sortBy = 'dueDate', sortOrder = 'ASC' } = query;
        const qb = this.tasksRepo
            .createQueryBuilder('task')
            .leftJoinAndSelect('task.assignedUser', 'assignedUser')
            .leftJoinAndSelect('task.createdBy', 'createdBy');

        if (user && user.role?.name === 'Sales Agent') {
            qb.andWhere('(task.assigned_user_id = :userId OR task.created_by_id = :userId)', { userId: user.id });
        }

        if (query.search) {
            qb.andWhere('task.title ILIKE :search', { search: `%${query.search}%` });
        }
        if (query.status) {
            qb.andWhere('task.status = :status', { status: query.status });
        }
        if (query.priority) {
            qb.andWhere('task.priority = :priority', { priority: query.priority });
        }

        qb.orderBy(`task.${sortBy}`, sortOrder)
            .skip((page - 1) * limit)
            .take(limit);

        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    async findOne(id: string, user?: any) {
        const task = await this.tasksRepo.findOne({
            where: { id },
            relations: ['assignedUser', 'createdBy'],
        });
        if (!task) throw new NotFoundException('Task not found');

        // RBAC logic: Sales Agents can only view tasks assigned to them or created by them
        if (user && user.role?.name === 'Sales Agent') {
            const isAssigned = task.assigned_user_id === user.id;
            const isCreator = task.created_by_id === user.id;

            if (!isAssigned && !isCreator) {
                throw new NotFoundException('Task not found or access denied');
            }
        }

        return task;
    }

    async create(dto: CreateTaskDto, user?: any) {
        const userId = user?.id;
        // Auto-assign if Sales Agent
        if (user && user.role?.name === 'Sales Agent') {
            dto.assigned_user_id = userId;
        }

        const task = this.tasksRepo.create({ ...dto, created_by_id: userId });
        return this.tasksRepo.save(task);
    }

    async update(id: string, dto: UpdateTaskDto, user?: any) {
        const task = await this.findOne(id, user);

        // Prevent Sales Agents from reassigning tasks
        if (user && user.role?.name === 'Sales Agent' && dto.assigned_user_id && dto.assigned_user_id !== user.id) {
            throw new BadRequestException('You cannot reassign tasks');
        }

        if (dto.assigned_user_id !== undefined) {
            task.assignedUser = null;
        }

        Object.assign(task, dto);
        return this.tasksRepo.save(task);
    }

    async remove(id: string, user?: any) {
        const task = await this.findOne(id, user);
        return this.tasksRepo.remove(task);
    }
}
