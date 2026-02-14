"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const deal_entity_1 = require("../deals/entities/deal.entity");
const lead_entity_1 = require("../leads/entities/lead.entity");
const activity_entity_1 = require("../activities/entities/activity.entity");
const task_entity_1 = require("../tasks/entities/task.entity");
let ReportsService = class ReportsService {
    dealsRepo;
    leadsRepo;
    activitiesRepo;
    tasksRepo;
    constructor(dealsRepo, leadsRepo, activitiesRepo, tasksRepo) {
        this.dealsRepo = dealsRepo;
        this.leadsRepo = leadsRepo;
        this.activitiesRepo = activitiesRepo;
        this.tasksRepo = tasksRepo;
    }
    async getDashboardSummary() {
        const [totalDeals, totalLeads, totalActivities, totalTasks] = await Promise.all([
            this.dealsRepo.count(),
            this.leadsRepo.count(),
            this.activitiesRepo.count(),
            this.tasksRepo.count(),
        ]);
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
    async getLeadRevenueOverTime(months = 12, startDate, endDate) {
        const qb = this.leadsRepo
            .createQueryBuilder('lead')
            .select("TO_CHAR(lead.createdAt, 'YYYY-MM')", 'month')
            .addSelect('SUM(lead.estimatedValue)', 'revenue')
            .addSelect('COUNT(*)', 'dealCount')
            .groupBy("TO_CHAR(lead.createdAt, 'YYYY-MM')")
            .orderBy("TO_CHAR(lead.createdAt, 'YYYY-MM')", 'ASC');
        if (startDate && endDate) {
            qb.andWhere('lead.createdAt BETWEEN :startDate AND :endDate', {
                startDate: new Date(startDate),
                endDate: new Date(endDate),
            });
        }
        const result = await qb.limit(24).getRawMany();
        return result;
    }
    async getDetailedLeads(filters = {}) {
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
    async getRevenueOverTime(months = 6) {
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
    async getTopSalesAgents(limit = 5) {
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
};
exports.ReportsService = ReportsService;
exports.ReportsService = ReportsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(deal_entity_1.Deal)),
    __param(1, (0, typeorm_1.InjectRepository)(lead_entity_1.Lead)),
    __param(2, (0, typeorm_1.InjectRepository)(activity_entity_1.Activity)),
    __param(3, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ReportsService);
//# sourceMappingURL=reports.service.js.map