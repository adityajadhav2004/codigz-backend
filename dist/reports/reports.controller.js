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
exports.ReportsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const reports_service_1 = require("./reports.service");
let ReportsController = class ReportsController {
    reportsService;
    constructor(reportsService) {
        this.reportsService = reportsService;
    }
    getDashboard() {
        return this.reportsService.getDashboardSummary();
    }
    getLeadsByStatus() {
        return this.reportsService.getLeadsByStatus();
    }
    getLeadsBySource() {
        return this.reportsService.getLeadsBySource();
    }
    getLeadsByManager() {
        return this.reportsService.getLeadsByAssignedUser();
    }
    getLeadsRevenue(months, startDate, endDate) {
        return this.reportsService.getLeadRevenueOverTime(months || 6, startDate, endDate);
    }
    getDetailedLeads(status, source, userId, startDate, endDate) {
        return this.reportsService.getDetailedLeads({ status, source, userId, startDate, endDate });
    }
    getDealsByStage() {
        return this.reportsService.getDealsByStage();
    }
    getRevenue(months) {
        return this.reportsService.getRevenueOverTime(months || 6);
    }
    getTopAgents(limit) {
        return this.reportsService.getTopSalesAgents(limit || 5);
    }
};
exports.ReportsController = ReportsController;
__decorate([
    (0, common_1.Get)('dashboard'),
    (0, swagger_1.ApiOperation)({ summary: 'Get dashboard summary' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getDashboard", null);
__decorate([
    (0, common_1.Get)('leads-by-status'),
    (0, swagger_1.ApiOperation)({ summary: 'Get leads grouped by status with value' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getLeadsByStatus", null);
__decorate([
    (0, common_1.Get)('leads-by-source'),
    (0, swagger_1.ApiOperation)({ summary: 'Get leads grouped by source' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getLeadsBySource", null);
__decorate([
    (0, common_1.Get)('leads-by-manager'),
    (0, swagger_1.ApiOperation)({ summary: 'Get leads grouped by assigned manager' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getLeadsByManager", null);
__decorate([
    (0, common_1.Get)('leads-revenue'),
    (0, swagger_1.ApiOperation)({ summary: 'Get lead revenue over time' }),
    (0, swagger_1.ApiQuery)({ name: 'months', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'startDate', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'endDate', required: false }),
    __param(0, (0, common_1.Query)('months')),
    __param(1, (0, common_1.Query)('startDate')),
    __param(2, (0, common_1.Query)('endDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String, String]),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getLeadsRevenue", null);
__decorate([
    (0, common_1.Get)('leads-detailed'),
    (0, swagger_1.ApiOperation)({ summary: 'Get detailed leads with filters' }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'source', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'userId', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'startDate', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'endDate', required: false }),
    __param(0, (0, common_1.Query)('status')),
    __param(1, (0, common_1.Query)('source')),
    __param(2, (0, common_1.Query)('userId')),
    __param(3, (0, common_1.Query)('startDate')),
    __param(4, (0, common_1.Query)('endDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getDetailedLeads", null);
__decorate([
    (0, common_1.Get)('deals-by-stage'),
    (0, swagger_1.ApiOperation)({ summary: 'Get deals grouped by stage' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getDealsByStage", null);
__decorate([
    (0, common_1.Get)('revenue'),
    (0, swagger_1.ApiOperation)({ summary: 'Get revenue over time' }),
    (0, swagger_1.ApiQuery)({ name: 'months', required: false, type: Number }),
    __param(0, (0, common_1.Query)('months')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getRevenue", null);
__decorate([
    (0, common_1.Get)('top-agents'),
    (0, swagger_1.ApiOperation)({ summary: 'Get top performing sales agents' }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, type: Number }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getTopAgents", null);
exports.ReportsController = ReportsController = __decorate([
    (0, swagger_1.ApiTags)('Reports'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('reports'),
    __metadata("design:paramtypes", [reports_service_1.ReportsService])
], ReportsController);
//# sourceMappingURL=reports.controller.js.map