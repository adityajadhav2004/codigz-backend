import { TaskPriority, TaskStatus } from '../entities/task.entity';
export declare class CreateTaskDto {
    title: string;
    description?: string;
    dueDate?: string;
    priority?: TaskPriority;
    status?: TaskStatus;
    relatedEntityType?: string;
    relatedEntityId?: string;
    assigned_user_id?: string;
}
