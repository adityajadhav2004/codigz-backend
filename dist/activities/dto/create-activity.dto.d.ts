import { ActivityType } from '../entities/activity.entity';
export declare class CreateActivityDto {
    type: ActivityType;
    title: string;
    description?: string;
    scheduledAt: string;
    isCompleted?: boolean;
    relatedEntityType?: string;
    relatedEntityId?: string;
    assigned_user_id?: string;
}
