import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Deal } from './entities/deal.entity';
import { CreateDealDto } from './dto/create-deal.dto';
import { UpdateDealDto } from './dto/update-deal.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { PipelinesService } from '../pipelines/pipelines.service';

@Injectable()
export class DealsService {
    constructor(
        @InjectRepository(Deal)
        private dealsRepo: Repository<Deal>,
        private pipelinesService: PipelinesService,
    ) { }

    async findAll(query: PaginationDto & { pipeline_id?: string; stage_id?: string }, user?: any) {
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

    async findOne(id: string, user?: any) {
        const deal = await this.dealsRepo.findOne({
            where: { id },
            relations: ['stage', 'pipeline', 'contact', 'company', 'owner'],
        });
        if (!deal) throw new NotFoundException('Deal not found');

        // RBAC Check
        if (user && user.role?.name === 'Sales Agent' && deal.owner_id !== user.id) {
            throw new NotFoundException('Deal not found or access denied');
        }

        return deal;
    }

    async create(dto: CreateDealDto, user?: any) {
        if (user && user.role?.name === 'Sales Agent') {
            dto.owner_id = user.id;
        }
        const deal = this.dealsRepo.create(dto);
        return this.dealsRepo.save(deal);
    }

    async update(id: string, dto: UpdateDealDto, user?: any) {
        const deal = await this.findOne(id, user);

        // Prevent Sales Agents from reassigning deals
        if (user && user.role?.name === 'Sales Agent' && dto.owner_id && dto.owner_id !== user.id) {
            throw new BadRequestException('You cannot reassign deals');
        }

        // If owner_id is changing, clear the relation object
        if (dto.owner_id !== undefined) {
            deal.owner = null;
        }

        Object.assign(deal, dto);
        return this.dealsRepo.save(deal);
    }

    async remove(id: string, user?: any) {
        const deal = await this.findOne(id, user);
        return this.dealsRepo.remove(deal);
    }

    async getDealsByStage(pipelineId: string, user?: any) {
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

        // Group deals by stage_id
        return (pipeline.stages || []).sort((a, b) => a.order - b.order).map(stage => ({
            stage,
            deals: deals.filter(deal => deal.stage_id === stage.id),
        }));
    }
}
