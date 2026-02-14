import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './entities/notification.entity';
import { CreateNotificationDto } from './dto/create-notification.dto';

@Injectable()
export class NotificationsService {
    constructor(
        @InjectRepository(Notification)
        private notificationsRepo: Repository<Notification>,
    ) { }

    async findByUser(userId: string) {
        return this.notificationsRepo.find({
            where: { user_id: userId },
            order: { createdAt: 'DESC' },
            take: 50,
        });
    }

    async getUnreadCount(userId: string) {
        return this.notificationsRepo.count({
            where: { user_id: userId, isRead: false },
        });
    }

    async create(dto: CreateNotificationDto) {
        const notification = this.notificationsRepo.create(dto);
        return this.notificationsRepo.save(notification);
    }

    async markAsRead(id: string) {
        await this.notificationsRepo.update(id, { isRead: true });
        return { message: 'Marked as read' };
    }

    async markAllAsRead(userId: string) {
        await this.notificationsRepo.update(
            { user_id: userId, isRead: false },
            { isRead: true },
        );
        return { message: 'All notifications marked as read' };
    }
}
