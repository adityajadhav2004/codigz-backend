import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lead, LeadStatus } from './entities/lead.entity';
import { Contact } from '../contacts/entities/contact.entity';
import { Deal } from '../deals/entities/deal.entity';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

import { CompaniesService } from '../companies/companies.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class LeadsService {
    constructor(
        @InjectRepository(Lead)
        private leadsRepo: Repository<Lead>,
        @InjectRepository(Contact)
        private contactsRepo: Repository<Contact>,
        @InjectRepository(Deal)
        private dealsRepo: Repository<Deal>,
        private companiesService: CompaniesService,
        private notificationsService: NotificationsService,
    ) { }

    async findAll(query: PaginationDto & { status?: LeadStatus }, user?: any) {
        const { page = 1, limit = 10, search, sortBy = 'createdAt', sortOrder = 'DESC' } = query;
        const qb = this.leadsRepo
            .createQueryBuilder('lead')
            .leftJoinAndSelect('lead.company', 'company')
            .leftJoinAndSelect('lead.assignedUser', 'assignedUser');

        if (user && user.role?.name === 'Sales Agent') {
            qb.andWhere('lead.assigned_user_id = :userId', { userId: user.id });
        }

        if (search) {
            qb.andWhere(
                '(lead.firstName ILIKE :search OR lead.lastName ILIKE :search OR lead.email ILIKE :search)',
                { search: `%${search}%` },
            );
        }

        if (query.status && query.status !== '' as any) {
            // Using exact match for enum, ensuring value is trimmed
            qb.andWhere('lead.status = :status', { status: String(query.status).trim() });
        }

        qb.orderBy(`lead.${sortBy}`, sortOrder)
            .skip((page - 1) * limit)
            .take(limit);

        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    async findOne(id: string, user?: any) {
        const lead = await this.leadsRepo.findOne({
            where: { id },
            relations: ['company', 'assignedUser'],
        });
        if (!lead) throw new NotFoundException('Lead not found');

        // RBAC Check
        if (user && user.role?.name === 'Sales Agent' && lead.assigned_user_id !== user.id) {
            throw new NotFoundException('Lead not found or access denied');
        }

        return lead;
    }

    async create(dto: CreateLeadDto, user?: any) {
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
        delete dto.companyName; // Clean up before saving to avoid TypeORM error if property doesn't exist on entity

        // Auto-assign to sales agent
        if (user && user.role?.name === 'Sales Agent') {
            dto.assigned_user_id = user.id;
        }

        const lead = this.leadsRepo.create(dto);
        return this.leadsRepo.save(lead);
    }

    async update(id: string, dto: UpdateLeadDto, user?: any) {
        const lead = await this.findOne(id, user); // Enforces RBAC

        // If assigned_user_id is changing, clear the relation object to force TypeORM to use the new ID
        if (dto.assigned_user_id !== undefined) {
            lead.assignedUser = null;

            // Notify the new assignee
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

    async remove(id: string, user?: any) {
        const lead = await this.findOne(id, user); // Enforces RBAC
        return this.leadsRepo.remove(lead);
    }

    async convert(id: string, ownerId?: string) {
        const lead = await this.findOne(id);

        if (lead.status === LeadStatus.CONVERTED) {
            throw new BadRequestException('Lead is already converted');
        }

        // Create contact from lead
        const contact = this.contactsRepo.create({
            firstName: lead.firstName,
            lastName: lead.lastName,
            email: lead.email,
            phone: lead.phone,
            company_id: lead.company_id,
            assigned_user_id: lead.assigned_user_id,
        });
        const savedContact = await this.contactsRepo.save(contact);

        // Create deal from lead
        const deal = this.dealsRepo.create({
            title: `Deal - ${lead.firstName} ${lead.lastName}`,
            value: lead.estimatedValue || 0,
            contact_id: savedContact.id,
            company_id: lead.company_id,
            owner_id: ownerId || lead.assigned_user_id,
        });
        const savedDeal = await this.dealsRepo.save(deal);

        // Update lead status
        lead.status = LeadStatus.CONVERTED;
        lead.convertedContactId = savedContact.id;
        lead.convertedDealId = savedDeal.id;
        await this.leadsRepo.save(lead);

        return {
            lead,
            contact: savedContact,
            deal: savedDeal,
        };
    }
}
