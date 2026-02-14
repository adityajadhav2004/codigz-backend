import { Repository } from 'typeorm';
import { Lead, LeadStatus } from './entities/lead.entity';
import { Contact } from '../contacts/entities/contact.entity';
import { Deal } from '../deals/entities/deal.entity';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { CompaniesService } from '../companies/companies.service';
import { NotificationsService } from '../notifications/notifications.service';
export declare class LeadsService {
    private leadsRepo;
    private contactsRepo;
    private dealsRepo;
    private companiesService;
    private notificationsService;
    constructor(leadsRepo: Repository<Lead>, contactsRepo: Repository<Contact>, dealsRepo: Repository<Deal>, companiesService: CompaniesService, notificationsService: NotificationsService);
    findAll(query: PaginationDto & {
        status?: LeadStatus;
    }, user?: any): Promise<{
        data: Lead[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string, user?: any): Promise<Lead>;
    create(dto: CreateLeadDto, user?: any): Promise<Lead>;
    update(id: string, dto: UpdateLeadDto, user?: any): Promise<Lead>;
    remove(id: string, user?: any): Promise<Lead>;
    convert(id: string, ownerId?: string): Promise<{
        lead: Lead;
        contact: Contact;
        deal: Deal;
    }>;
}
