import { Repository } from 'typeorm';
import { Notification } from './entities/notification.entity';
import { CreateNotificationDto } from './dto/create-notification.dto';
export declare class NotificationsService {
    private notificationsRepo;
    constructor(notificationsRepo: Repository<Notification>);
    findByUser(userId: string): Promise<Notification[]>;
    getUnreadCount(userId: string): Promise<number>;
    create(dto: CreateNotificationDto): Promise<Notification>;
    markAsRead(id: string): Promise<{
        message: string;
    }>;
    markAllAsRead(userId: string): Promise<{
        message: string;
    }>;
}
