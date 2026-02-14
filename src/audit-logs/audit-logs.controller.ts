import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuditLogsService } from './audit-logs.service';
import { PaginationDto } from '../common/dto/pagination.dto';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Audit Logs')
@ApiBearerAuth()
@Controller('audit-logs')
export class AuditLogsController {
    constructor(private readonly auditLogsService: AuditLogsService) { }

    @Get()
    @Roles('Admin')
    @ApiOperation({ summary: 'Get all audit logs (Admin only)' })
    @ApiQuery({ name: 'entityType', required: false })
    findAll(
        @Query() query: PaginationDto,
        @Query('entityType') entityType?: string,
    ) {
        return this.auditLogsService.findAll({ ...query, entityType });
    }
}
