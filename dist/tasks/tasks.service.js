"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const task_entity_1 = require("./entities/task.entity");
let TasksService = class TasksService {
    tasksRepo;
    constructor(tasksRepo) {
        this.tasksRepo = tasksRepo;
    }
    async findAll(query, user) {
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
    async findOne(id, user) {
        const task = await this.tasksRepo.findOne({
            where: { id },
            relations: ['assignedUser', 'createdBy'],
        });
        if (!task)
            throw new common_1.NotFoundException('Task not found');
        if (user && user.role?.name === 'Sales Agent') {
            const isAssigned = task.assigned_user_id === user.id;
            const isCreator = task.created_by_id === user.id;
            if (!isAssigned && !isCreator) {
                throw new common_1.NotFoundException('Task not found or access denied');
            }
        }
        return task;
    }
    async create(dto, user) {
        const userId = user?.id;
        if (user && user.role?.name === 'Sales Agent') {
            dto.assigned_user_id = userId;
        }
        const task = this.tasksRepo.create({ ...dto, created_by_id: userId });
        return this.tasksRepo.save(task);
    }
    async update(id, dto, user) {
        const task = await this.findOne(id, user);
        if (user && user.role?.name === 'Sales Agent' && dto.assigned_user_id && dto.assigned_user_id !== user.id) {
            throw new common_1.BadRequestException('You cannot reassign tasks');
        }
        if (dto.assigned_user_id !== undefined) {
            task.assignedUser = null;
        }
        Object.assign(task, dto);
        return this.tasksRepo.save(task);
    }
    async remove(id, user) {
        const task = await this.findOne(id, user);
        return this.tasksRepo.remove(task);
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TasksService);
//# sourceMappingURL=tasks.service.js.map