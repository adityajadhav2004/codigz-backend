import { NotificationsService } from './notifications.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    findMine(userId: string): Promise<import("./entities/notification.entity").Notification[]>;
    getUnreadCount(userId: string): Promise<number>;
    create(dto: CreateNotificationDto): Promise<import("./entities/notification.entity").Notification>;
    markAsRead(id: string): Promise<{
        message: string;
    }>;
    markAllAsRead(userId: string): Promise<{
        message: string;
    }>;
}
