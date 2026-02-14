import { User } from '../../users/entities/user.entity';
export declare class Note {
    id: string;
    content: string;
    entityType: string;
    entityId: string;
    createdBy: User;
    created_by_id: string;
    createdAt: Date;
    updatedAt: Date;
}
