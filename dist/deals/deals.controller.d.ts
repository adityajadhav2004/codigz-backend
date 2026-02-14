import { DealsService } from './deals.service';
import { CreateDealDto } from './dto/create-deal.dto';
import { UpdateDealDto } from './dto/update-deal.dto';
import { DealsQueryDto } from './dto/deals-query.dto';
export declare class DealsController {
    private readonly dealsService;
    constructor(dealsService: DealsService);
    findAll(query: DealsQueryDto, user: any): Promise<{
        data: import("./entities/deal.entity").Deal[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getDealsByStage(pipelineId: string, user: any): Promise<{
        stage: import("../pipelines/entities/stage.entity").Stage;
        deals: import("./entities/deal.entity").Deal[];
    }[]>;
    findOne(id: string, user: any): Promise<import("./entities/deal.entity").Deal>;
    create(dto: CreateDealDto, user: any): Promise<import("./entities/deal.entity").Deal>;
    update(id: string, dto: UpdateDealDto, user: any): Promise<import("./entities/deal.entity").Deal>;
    remove(id: string, user: any): Promise<import("./entities/deal.entity").Deal>;
}
