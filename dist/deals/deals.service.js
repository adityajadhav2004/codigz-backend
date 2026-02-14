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
exports.DealsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const deal_entity_1 = require("./entities/deal.entity");
const pipelines_service_1 = require("../pipelines/pipelines.service");
let DealsService = class DealsService {
    dealsRepo;
    pipelinesService;
    constructor(dealsRepo, pipelinesService) {
        this.dealsRepo = dealsRepo;
        this.pipelinesService = pipelinesService;
    }
    async findAll(query, user) {
        const { page = 1, limit = 10, search, sortBy = 'createdAt', sortOrder = 'DESC' } = query;
        const qb = this.dealsRepo
            .createQueryBuilder('deal')
            .leftJoinAndSelect('deal.stage', 'stage')
            .leftJoinAndSelect('deal.pipeline', 'pipeline')
            .leftJoinAndSelect('deal.contact', 'contact')
            .leftJoinAndSelect('deal.company', 'company')
            .leftJoinAndSelect('deal.owner', 'owner');
        if (user && user.role?.name === 'Sales Agent') {
            qb.andWhere('deal.owner_id = :userId', { userId: user.id });
        }
        if (search) {
            qb.andWhere('deal.title ILIKE :search', { search: `%${search}%` });
        }
        if (query.pipeline_id) {
            qb.andWhere('deal.pipeline_id = :pipelineId', {
                pipelineId: query.pipeline_id,
            });
        }
        if (query.stage_id) {
            qb.andWhere('deal.stage_id = :stageId', { stageId: query.stage_id });
        }
        qb.orderBy(`deal.${sortBy}`, sortOrder)
            .skip((page - 1) * limit)
            .take(limit);
        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    async findOne(id, user) {
        const deal = await this.dealsRepo.findOne({
            where: { id },
            relations: ['stage', 'pipeline', 'contact', 'company', 'owner'],
        });
        if (!deal)
            throw new common_1.NotFoundException('Deal not found');
        if (user && user.role?.name === 'Sales Agent' && deal.owner_id !== user.id) {
            throw new common_1.NotFoundException('Deal not found or access denied');
        }
        return deal;
    }
    async create(dto, user) {
        if (user && user.role?.name === 'Sales Agent') {
            dto.owner_id = user.id;
        }
        const deal = this.dealsRepo.create(dto);
        return this.dealsRepo.save(deal);
    }
    async update(id, dto, user) {
        const deal = await this.findOne(id, user);
        if (user && user.role?.name === 'Sales Agent' && dto.owner_id && dto.owner_id !== user.id) {
            throw new common_1.BadRequestException('You cannot reassign deals');
        }
        if (dto.owner_id !== undefined) {
            deal.owner = null;
        }
        Object.assign(deal, dto);
        return this.dealsRepo.save(deal);
    }
    async remove(id, user) {
        const deal = await this.findOne(id, user);
        return this.dealsRepo.remove(deal);
    }
    async getDealsByStage(pipelineId, user) {
        const pipeline = await this.pipelinesService.findOne(pipelineId);
        const qb = this.dealsRepo
            .createQueryBuilder('deal')
            .leftJoinAndSelect('deal.stage', 'stage')
            .leftJoinAndSelect('deal.contact', 'contact')
            .leftJoinAndSelect('deal.company', 'company')
            .leftJoinAndSelect('deal.owner', 'owner')
            .where('deal.pipeline_id = :pipelineId', { pipelineId });
        if (user && user.role?.name === 'Sales Agent') {
            qb.andWhere('deal.owner_id = :userId', { userId: user.id });
        }
        const deals = await qb.getMany();
        return (pipeline.stages || []).sort((a, b) => a.order - b.order).map(stage => ({
            stage,
            deals: deals.filter(deal => deal.stage_id === stage.id),
        }));
    }
};
exports.DealsService = DealsService;
exports.DealsService = DealsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(deal_entity_1.Deal)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        pipelines_service_1.PipelinesService])
], DealsService);
//# sourceMappingURL=deals.service.js.map