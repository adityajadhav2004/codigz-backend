import { User } from '../../users/entities/user.entity';
export declare enum TaskPriority {
    LOW = "Low",
    MEDIUM = "Medium",
    HIGH = "High",
    URGENT = "Urgent"
}
export declare enum TaskStatus {
    TODO = "Todo",
    IN_PROGRESS = "InProgress",
    DONE = "Done"
}
export declare class Task {
    id: string;
    title: string;
    description: string;
    dueDate: Date;
    priority: TaskPriority;
    status: TaskStatus;
    relatedEntityType: string;
    relatedEntityId: string;
    assignedUser: User | null;
    assigned_user_id: string;
    createdBy: User;
    created_by_id: string;
    createdAt: Date;
    updatedAt: Date;
}
