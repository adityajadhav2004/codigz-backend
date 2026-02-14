import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from './entities/audit-log.entity';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class AuditLogsService {
    constructor(
        @InjectRepository(AuditLog)
        private auditLogsRepo: Repository<AuditLog>,
    ) { }

    async findAll(query: PaginationDto & { entityType?: string }) {
        const { page = 1, limit = 20, sortOrder = 'DESC' } = query;
        const qb = this.auditLogsRepo
            .createQueryBuilder('log')
            .leftJoinAndSelect('log.user', 'user');

        if (query.entityType) {
            qb.where('log.entityType = :entityType', {
                entityType: query.entityType,
            });
        }

        qb.orderBy('log.createdAt', sortOrder)
            .skip((page - 1) * limit)
            .take(limit);

        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    async log(
        action: string,
        entityType: string,
        entityId: string,
        userId?: string,
        oldValue?: any,
        newValue?: any,
        ipAddress?: string,
    ) {
        const entry = this.auditLogsRepo.create({
            action,
            entityType,
            entityId,
            user_id: userId,
            oldValue,
            newValue,
            ipAddress,
        });
        return this.auditLogsRepo.save(entry);
    }
}
