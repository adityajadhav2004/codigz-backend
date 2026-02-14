import { ReportsService } from './reports.service';
export declare class ReportsController {
    private readonly reportsService;
    constructor(reportsService: ReportsService);
    getDashboard(): Promise<{
        totalDeals: number;
        totalLeads: number;
        totalActivities: number;
        totalTasks: number;
        totalRevenue: number;
    }>;
    getLeadsByStatus(): Promise<any[]>;
    getLeadsBySource(): Promise<any[]>;
    getLeadsByManager(): Promise<any[]>;
    getLeadsRevenue(months?: number, startDate?: string, endDate?: string): Promise<any[]>;
    getDetailedLeads(status?: string, source?: string, userId?: string, startDate?: string, endDate?: string): Promise<import("../leads/entities/lead.entity").Lead[]>;
    getDealsByStage(): Promise<any[]>;
    getRevenue(months?: number): Promise<any[]>;
    getTopAgents(limit?: number): Promise<any[]>;
}
