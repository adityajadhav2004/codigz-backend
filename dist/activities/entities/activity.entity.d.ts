import { User } from '../../users/entities/user.entity';
export declare enum ActivityType {
    CALL = "Call",
    MEETING = "Meeting",
    EMAIL = "Email",
    FOLLOW_UP = "Follow-up"
}
export declare class Activity {
    id: string;
    type: ActivityType;
    title: string;
    description: string;
    scheduledAt: Date;
    isCompleted: boolean;
    relatedEntityType: string;
    relatedEntityId: string;
    assignedUser: User | null;
    assigned_user_id: string;
    createdAt: Date;
    updatedAt: Date;
}
