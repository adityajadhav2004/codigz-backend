import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Deal } from '../deals/entities/deal.entity';
import { Lead } from '../leads/entities/lead.entity';
import { Activity } from '../activities/entities/activity.entity';
import { Task } from '../tasks/entities/task.entity';

@Injectable()
export class ReportsService {
    constructor(
        @InjectRepository(Deal)
        private dealsRepo: Repository<Deal>,
        @InjectRepository(Lead)
        private leadsRepo: Repository<Lead>,
        @InjectRepository(Activity)
        private activitiesRepo: Repository<Activity>,
        @InjectRepository(Task)
        private tasksRepo: Repository<Task>,
    ) { }

    async getDashboardSummary() {
        const [totalDeals, totalLeads, totalActivities, totalTasks] =
            await Promise.all([
                this.dealsRepo.count(),
                this.leadsRepo.count(),
                this.activitiesRepo.count(),
                this.tasksRepo.count(),
            ]);

        // Calculate total revenue from leads with estimatedValue
        const totalRevenue = await this.leadsRepo
            .createQueryBuilder('lead')
            .where('lead.status = :status', { status: 'Converted' })
            .select('SUM(lead.estimatedValue)', 'total')
            .getRawOne();

        return {
            totalDeals,
            totalLeads,
            totalActivities,
            totalTasks,
            totalRevenue: parseFloat(totalRevenue?.total || '0'),
        };
    }

    // Lead Reports - Stage Distribution
    async getLeadsByStatus() {
        const data = await this.leadsRepo
            .createQueryBuilder('lead')
            .select('lead.status', 'status')
            .addSelect('COUNT(*)', 'count')
            .addSelect('SUM(lead.estimatedValue)', 'totalValue')
            .groupBy('lead.status')
            .getRawMany();
        return data.map(item => ({ 
            ...item, 
            count: parseInt(item.count),
            totalValue: parseFloat(item.totalValue || '0')
        }));
    }

    // Lead Reports - By Source
    async getLeadsBySource() {
        const data = await this.leadsRepo
            .createQueryBuilder('lead')
            .select('lead.source', 'source')
            .addSelect('COUNT(*)', 'count')
            .addSelect('SUM(lead.estimatedValue)', 'totalValue')
            .where('lead.source IS NOT NULL')
            .groupBy('lead.source')
            .orderBy('COUNT(*)', 'DESC')
            .getRawMany();
        return data.map(item => ({ 
            ...item, 
            count: parseInt(item.count),
            totalValue: parseFloat(item.totalValue || '0')
        }));
    }

    // Lead Reports - By Assigned User (Manager Performance)
    async getLeadsByAssignedUser() {
        const data = await this.leadsRepo
            .createQueryBuilder('lead')
            .leftJoin('lead.assignedUser', 'user')
            .select("CONCAT(user.firstName, ' ', user.lastName)", 'name')
            .addSelect('user.id', 'userId')
            .addSelect('COUNT(*)', 'count')
            .addSelect('SUM(lead.estimatedValue)', 'totalValue')
            .where('lead.assignedUser IS NOT NULL')
            .groupBy('user.id')
            .addGroupBy('user.firstName')
            .addGroupBy('user.lastName')
            .orderBy('SUM(lead.estimatedValue)', 'DESC')
            .getRawMany();
        return data.map(item => ({ 
            ...item, 
            count: parseInt(item.count),
            totalValue: parseFloat(item.totalValue || '0')
        }));
    }

    // Lead Reports - Revenue Over Time
    async getLeadRevenueOverTime(months: number = 12, startDate?: string, endDate?: string) {
        const qb = this.leadsRepo
            .createQueryBuilder('lead')
            .select("TO_CHAR(lead.createdAt, 'YYYY-MM')", 'month')
            .addSelect('SUM(lead.estimatedValue)', 'revenue')
            .addSelect('COUNT(*)', 'dealCount')
            .groupBy("TO_CHAR(lead.createdAt, 'YYYY-MM')")
            .orderBy("TO_CHAR(lead.createdAt, 'YYYY-MM')", 'ASC');

        // Apply date range filter if provided
        if (startDate && endDate) {
            qb.andWhere('lead.createdAt BETWEEN :startDate AND :endDate', {
                startDate: new Date(startDate),
                endDate: new Date(endDate),
            });
        }

        // Increase limit to handle up to 12-24 months of data
        const result = await qb.limit(24).getRawMany();
        return result;
    }

    // Detailed Lead Data for Table
    async getDetailedLeads(filters: any = {}) {
        const qb = this.leadsRepo
            .createQueryBuilder('lead')
            .leftJoinAndSelect('lead.assignedUser', 'assignedUser')
            .leftJoinAndSelect('lead.company', 'company');

        if (filters.status && filters.status !== 'All') {
            qb.andWhere('lead.status = :status', { status: filters.status });
        }
        if (filters.source && filters.source !== 'All') {
            qb.andWhere('lead.source = :source', { source: filters.source });
        }
        if (filters.userId) {
            qb.andWhere('lead.assigned_user_id = :userId', { userId: filters.userId });
        }
        if (filters.startDate && filters.endDate) {
            qb.andWhere('lead.createdAt BETWEEN :startDate AND :endDate', {
                startDate: filters.startDate,
                endDate: filters.endDate,
            });
        }

        return qb.orderBy('lead.createdAt', 'DESC').getMany();
    }

    // Keep existing deal-based reports for reference
    async getDealsByStage() {
        const data = await this.dealsRepo
            .createQueryBuilder('deal')
            .leftJoin('deal.stage', 'stage')
            .select('stage.name', 'stage')
            .addSelect('COUNT(*)', 'count')
            .addSelect('SUM(deal.value)', 'totalValue')
            .groupBy('stage.name')
            .getRawMany();
        return data.map(item => ({ ...item, count: parseInt(item.count), totalValue: parseFloat(item.totalValue || '0') }));
    }

    async getRevenueOverTime(months: number = 6) {
        const result = await this.dealsRepo
            .createQueryBuilder('deal')
            .leftJoin('deal.stage', 'stage')
            .where('stage.name = :name', { name: 'Won' })
            .select("TO_CHAR(deal.createdAt, 'YYYY-MM')", 'month')
            .addSelect('SUM(deal.value)', 'revenue')
            .addSelect('COUNT(*)', 'dealCount')
            .groupBy("TO_CHAR(deal.createdAt, 'YYYY-MM')")
            .orderBy("TO_CHAR(deal.createdAt, 'YYYY-MM')", 'ASC')
            .limit(months)
            .getRawMany();

        return result;
    }

    async getTopSalesAgents(limit: number = 5) {
        return this.dealsRepo
            .createQueryBuilder('deal')
            .leftJoin('deal.owner', 'owner')
            .leftJoin('deal.stage', 'stage')
            .where('stage.name = :name', { name: 'Won' })
            .select('owner.id', 'userId')
            .addSelect("CONCAT(owner.firstName, ' ', owner.lastName)", 'name')
            .addSelect('COUNT(*)', 'dealsWon')
            .addSelect('SUM(deal.value)', 'totalRevenue')
            .groupBy('owner.id')
            .addGroupBy('owner.firstName')
            .addGroupBy('owner.lastName')
            .orderBy('SUM(deal.value)', 'DESC')
            .limit(limit)
            .getRawMany();
    }
}
