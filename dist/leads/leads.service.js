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
exports.LeadsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const lead_entity_1 = require("./entities/lead.entity");
const contact_entity_1 = require("../contacts/entities/contact.entity");
const deal_entity_1 = require("../deals/entities/deal.entity");
const companies_service_1 = require("../companies/companies.service");
const notifications_service_1 = require("../notifications/notifications.service");
let LeadsService = class LeadsService {
    leadsRepo;
    contactsRepo;
    dealsRepo;
    companiesService;
    notificationsService;
    constructor(leadsRepo, contactsRepo, dealsRepo, companiesService, notificationsService) {
        this.leadsRepo = leadsRepo;
        this.contactsRepo = contactsRepo;
        this.dealsRepo = dealsRepo;
        this.companiesService = companiesService;
        this.notificationsService = notificationsService;
    }
    async findAll(query, user) {
        const { page = 1, limit = 10, search, sortBy = 'createdAt', sortOrder = 'DESC' } = query;
        const qb = this.leadsRepo
            .createQueryBuilder('lead')
            .leftJoinAndSelect('lead.company', 'company')
            .leftJoinAndSelect('lead.assignedUser', 'assignedUser');
        if (user && user.role?.name === 'Sales Agent') {
            qb.andWhere('lead.assigned_user_id = :userId', { userId: user.id });
        }
        if (search) {
            qb.andWhere('(lead.firstName ILIKE :search OR lead.lastName ILIKE :search OR lead.email ILIKE :search)', { search: `%${search}%` });
        }
        if (query.status && query.status !== '') {
            qb.andWhere('lead.status = :status', { status: String(query.status).trim() });
        }
        qb.orderBy(`lead.${sortBy}`, sortOrder)
            .skip((page - 1) * limit)
            .take(limit);
        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    async findOne(id, user) {
        const lead = await this.leadsRepo.findOne({
            where: { id },
            relations: ['company', 'assignedUser'],
        });
        if (!lead)
            throw new common_1.NotFoundException('Lead not found');
        if (user && user.role?.name === 'Sales Agent' && lead.assigned_user_id !== user.id) {
            throw new common_1.NotFoundException('Lead not found or access denied');
        }
        return lead;
    }
    async create(dto, user) {
        if (!dto.company_id && dto.companyName) {
            let company = await this.companiesService.findByName(dto.companyName);
            if (!company) {
                company = await this.companiesService.create({
                    name: dto.companyName,
                    industry: 'Other',
                    size: 'Unknown',
                });
            }
            dto.company_id = company.id;
        }
        delete dto.companyName;
        if (user && user.role?.name === 'Sales Agent') {
            dto.assigned_user_id = user.id;
        }
        const lead = this.leadsRepo.create(dto);
        return this.leadsRepo.save(lead);
    }
    async update(id, dto, user) {
        const lead = await this.findOne(id, user);
        if (dto.assigned_user_id !== undefined) {
            lead.assignedUser = null;
            if (dto.assigned_user_id && dto.assigned_user_id !== lead.assigned_user_id) {
                await this.notificationsService.create({
                    user_id: dto.assigned_user_id,
                    title: 'Lead Assigned',
                    message: `You have been assigned lead: ${lead.firstName} ${lead.lastName}`,
                    type: 'lead_assigned',
                    link: `/leads/${lead.id}`,
                });
            }
        }
        Object.assign(lead, dto);
        return this.leadsRepo.save(lead);
    }
    async remove(id, user) {
        const lead = await this.findOne(id, user);
        return this.leadsRepo.remove(lead);
    }
    async convert(id, ownerId) {
        const lead = await this.findOne(id);
        if (lead.status === lead_entity_1.LeadStatus.CONVERTED) {
            throw new common_1.BadRequestException('Lead is already converted');
        }
        const contact = this.contactsRepo.create({
            firstName: lead.firstName,
            lastName: lead.lastName,
            email: lead.email,
            phone: lead.phone,
            company_id: lead.company_id,
            assigned_user_id: lead.assigned_user_id,
        });
        const savedContact = await this.contactsRepo.save(contact);
        const deal = this.dealsRepo.create({
            title: `Deal - ${lead.firstName} ${lead.lastName}`,
            value: lead.estimatedValue || 0,
            contact_id: savedContact.id,
            company_id: lead.company_id,
            owner_id: ownerId || lead.assigned_user_id,
        });
        const savedDeal = await this.dealsRepo.save(deal);
        lead.status = lead_entity_1.LeadStatus.CONVERTED;
        lead.convertedContactId = savedContact.id;
        lead.convertedDealId = savedDeal.id;
        await this.leadsRepo.save(lead);
        return {
            lead,
            contact: savedContact,
            deal: savedDeal,
        };
    }
};
exports.LeadsService = LeadsService;
exports.LeadsService = LeadsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(lead_entity_1.Lead)),
    __param(1, (0, typeorm_1.InjectRepository)(contact_entity_1.Contact)),
    __param(2, (0, typeorm_1.InjectRepository)(deal_entity_1.Deal)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        companies_service_1.CompaniesService,
        notifications_service_1.NotificationsService])
], LeadsService);
//# sourceMappingURL=leads.service.js.map