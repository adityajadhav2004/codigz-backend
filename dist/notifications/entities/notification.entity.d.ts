import { User } from '../../users/entities/user.entity';
export declare class Notification {
    id: string;
    type: string;
    title: string;
    message: string;
    isRead: boolean;
    link: string;
    user: User;
    user_id: string;
    createdAt: Date;
}
