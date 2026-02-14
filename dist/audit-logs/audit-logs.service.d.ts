import { Repository } from 'typeorm';
import { AuditLog } from './entities/audit-log.entity';
import { PaginationDto } from '../common/dto/pagination.dto';
export declare class AuditLogsService {
    private auditLogsRepo;
    constructor(auditLogsRepo: Repository<AuditLog>);
    findAll(query: PaginationDto & {
        entityType?: string;
    }): Promise<{
        data: AuditLog[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    log(action: string, entityType: string, entityId: string, userId?: string, oldValue?: any, newValue?: any, ipAddress?: string): Promise<AuditLog>;
}
