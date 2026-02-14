import { Repository } from 'typeorm';
import { Deal } from './entities/deal.entity';
import { CreateDealDto } from './dto/create-deal.dto';
import { UpdateDealDto } from './dto/update-deal.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { PipelinesService } from '../pipelines/pipelines.service';
export declare class DealsService {
    private dealsRepo;
    private pipelinesService;
    constructor(dealsRepo: Repository<Deal>, pipelinesService: PipelinesService);
    findAll(query: PaginationDto & {
        pipeline_id?: string;
        stage_id?: string;
    }, user?: any): Promise<{
        data: Deal[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string, user?: any): Promise<Deal>;
    create(dto: CreateDealDto, user?: any): Promise<Deal>;
    update(id: string, dto: UpdateDealDto, user?: any): Promise<Deal>;
    remove(id: string, user?: any): Promise<Deal>;
    getDealsByStage(pipelineId: string, user?: any): Promise<{
        stage: import("../pipelines/entities/stage.entity").Stage;
        deals: Deal[];
    }[]>;
}
