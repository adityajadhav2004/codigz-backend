import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { ReportsService } from './reports.service';

@ApiTags('Reports')
@ApiBearerAuth()
@Controller('reports')
export class ReportsController {
    constructor(private readonly reportsService: ReportsService) { }

    @Get('dashboard')
    @ApiOperation({ summary: 'Get dashboard summary' })
    getDashboard() {
        return this.reportsService.getDashboardSummary();
    }

    @Get('leads-by-status')
    @ApiOperation({ summary: 'Get leads grouped by status with value' })
    getLeadsByStatus() {
        return this.reportsService.getLeadsByStatus();
    }

    @Get('leads-by-source')
    @ApiOperation({ summary: 'Get leads grouped by source' })
    getLeadsBySource() {
        return this.reportsService.getLeadsBySource();
    }

    @Get('leads-by-manager')
    @ApiOperation({ summary: 'Get leads grouped by assigned manager' })
    getLeadsByManager() {
        return this.reportsService.getLeadsByAssignedUser();
    }

    @Get('leads-revenue')
    @ApiOperation({ summary: 'Get lead revenue over time' })
    @ApiQuery({ name: 'months', required: false, type: Number })
    @ApiQuery({ name: 'startDate', required: false })
    @ApiQuery({ name: 'endDate', required: false })
    getLeadsRevenue(
        @Query('months') months?: number,
        @Query('startDate') startDate?: string,
        @Query('endDate') endDate?: string,
    ) {
        return this.reportsService.getLeadRevenueOverTime(months || 6, startDate, endDate);
    }

    @Get('leads-detailed')
    @ApiOperation({ summary: 'Get detailed leads with filters' })
    @ApiQuery({ name: 'status', required: false })
    @ApiQuery({ name: 'source', required: false })
    @ApiQuery({ name: 'userId', required: false })
    @ApiQuery({ name: 'startDate', required: false })
    @ApiQuery({ name: 'endDate', required: false })
    getDetailedLeads(
        @Query('status') status?: string,
        @Query('source') source?: string,
        @Query('userId') userId?: string,
        @Query('startDate') startDate?: string,
        @Query('endDate') endDate?: string,
    ) {
        return this.reportsService.getDetailedLeads({ status, source, userId, startDate, endDate });
    }

    // Keep existing endpoints for backward compatibility
    @Get('deals-by-stage')
    @ApiOperation({ summary: 'Get deals grouped by stage' })
    getDealsByStage() {
        return this.reportsService.getDealsByStage();
    }

    @Get('revenue')
    @ApiOperation({ summary: 'Get revenue over time' })
    @ApiQuery({ name: 'months', required: false, type: Number })
    getRevenue(@Query('months') months?: number) {
        return this.reportsService.getRevenueOverTime(months || 6);
    }

    @Get('top-agents')
    @ApiOperation({ summary: 'Get top performing sales agents' })
    @ApiQuery({ name: 'limit', required: false, type: Number })
    getTopAgents(@Query('limit') limit?: number) {
        return this.reportsService.getTopSalesAgents(limit || 5);
    }
}
