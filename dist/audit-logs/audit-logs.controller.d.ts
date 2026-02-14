import { AuditLogsService } from './audit-logs.service';
import { PaginationDto } from '../common/dto/pagination.dto';
export declare class AuditLogsController {
    private readonly auditLogsService;
    constructor(auditLogsService: AuditLogsService);
    findAll(query: PaginationDto, entityType?: string): Promise<{
        data: import("./entities/audit-log.entity").AuditLog[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
}
