import { Repository } from 'typeorm';
import { Activity } from './entities/activity.entity';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
export declare class ActivitiesService {
    private activitiesRepo;
    constructor(activitiesRepo: Repository<Activity>);
    findAll(query: PaginationDto, user?: any): Promise<{
        data: Activity[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string, user?: any): Promise<Activity>;
    findByEntity(entityType: string, entityId: string, user?: any): Promise<Activity[]>;
    create(dto: CreateActivityDto, user?: any): Promise<Activity>;
    update(id: string, dto: UpdateActivityDto, user?: any): Promise<Activity>;
    remove(id: string, user?: any): Promise<Activity>;
}
