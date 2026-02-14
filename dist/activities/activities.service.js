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
exports.ActivitiesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const activity_entity_1 = require("./entities/activity.entity");
let ActivitiesService = class ActivitiesService {
    activitiesRepo;
    constructor(activitiesRepo) {
        this.activitiesRepo = activitiesRepo;
    }
    async findAll(query, user) {
        const { page = 1, limit = 10, sortBy = 'scheduledAt', sortOrder = 'DESC' } = query;
        const where = {};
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
    async findOne(id, user) {
        const activity = await this.activitiesRepo.findOne({
            where: { id },
            relations: ['assignedUser'],
        });
        if (!activity)
            throw new common_1.NotFoundException('Activity not found');
        if (user && user.role?.name === 'Sales Agent' && activity.assigned_user_id !== user.id) {
            throw new common_1.NotFoundException('Activity not found or access denied');
        }
        return activity;
    }
    async findByEntity(entityType, entityId, user) {
        const where = { relatedEntityType: entityType, relatedEntityId: entityId };
        if (user && user.role?.name === 'Sales Agent') {
            where.assigned_user_id = user.id;
        }
        return this.activitiesRepo.find({
            where,
            relations: ['assignedUser'],
            order: { scheduledAt: 'ASC' },
        });
    }
    async create(dto, user) {
        if (user && user.role?.name === 'Sales Agent') {
            dto.assigned_user_id = user.id;
        }
        const activity = this.activitiesRepo.create(dto);
        return this.activitiesRepo.save(activity);
    }
    async update(id, dto, user) {
        const activity = await this.findOne(id, user);
        if (user && user.role?.name === 'Sales Agent' && dto.assigned_user_id && dto.assigned_user_id !== user.id) {
            throw new common_1.BadRequestException('You cannot reassign activities');
        }
        if (dto.assigned_user_id !== undefined) {
            activity.assignedUser = null;
        }
        Object.assign(activity, dto);
        return this.activitiesRepo.save(activity);
    }
    async remove(id, user) {
        const activity = await this.findOne(id, user);
        return this.activitiesRepo.remove(activity);
    }
};
exports.ActivitiesService = ActivitiesService;
exports.ActivitiesService = ActivitiesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(activity_entity_1.Activity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ActivitiesService);
//# sourceMappingURL=activities.service.js.map