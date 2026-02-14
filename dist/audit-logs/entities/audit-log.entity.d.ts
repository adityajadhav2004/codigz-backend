import { User } from '../../users/entities/user.entity';
export declare class AuditLog {
    id: string;
    action: string;
    entityType: string;
    entityId: string;
    oldValue: Record<string, any>;
    newValue: Record<string, any>;
    user: User;
    user_id: string;
    ipAddress: string;
    createdAt: Date;
}
