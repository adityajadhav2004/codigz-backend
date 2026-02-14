import { ActivitiesService } from './activities.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
export declare class ActivitiesController {
    private readonly activitiesService;
    constructor(activitiesService: ActivitiesService);
    findAll(query: PaginationDto, user: any): Promise<{
        data: import("./entities/activity.entity").Activity[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findByEntity(entityType: string, entityId: string, user: any): Promise<import("./entities/activity.entity").Activity[]>;
    findOne(id: string, user: any): Promise<import("./entities/activity.entity").Activity>;
    create(dto: CreateActivityDto, user: any): Promise<import("./entities/activity.entity").Activity>;
    update(id: string, dto: UpdateActivityDto, user: any): Promise<import("./entities/activity.entity").Activity>;
    remove(id: string, user: any): Promise<import("./entities/activity.entity").Activity>;
}
