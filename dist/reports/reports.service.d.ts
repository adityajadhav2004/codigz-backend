import { Repository } from 'typeorm';
import { Deal } from '../deals/entities/deal.entity';
import { Lead } from '../leads/entities/lead.entity';
import { Activity } from '../activities/entities/activity.entity';
import { Task } from '../tasks/entities/task.entity';
export declare class ReportsService {
    private dealsRepo;
    private leadsRepo;
    private activitiesRepo;
    private tasksRepo;
    constructor(dealsRepo: Repository<Deal>, leadsRepo: Repository<Lead>, activitiesRepo: Repository<Activity>, tasksRepo: Repository<Task>);
    getDashboardSummary(): Promise<{
        totalDeals: number;
        totalLeads: number;
        totalActivities: number;
        totalTasks: number;
        totalRevenue: number;
    }>;
    getLeadsByStatus(): Promise<any[]>;
    getLeadsBySource(): Promise<any[]>;
    getLeadsByAssignedUser(): Promise<any[]>;
    getLeadRevenueOverTime(months?: number, startDate?: string, endDate?: string): Promise<any[]>;
    getDetailedLeads(filters?: any): Promise<Lead[]>;
    getDealsByStage(): Promise<any[]>;
    getRevenueOverTime(months?: number): Promise<any[]>;
    getTopSalesAgents(limit?: number): Promise<any[]>;
}
