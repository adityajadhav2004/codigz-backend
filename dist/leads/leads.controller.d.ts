import { LeadsService } from './leads.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';
import { LeadsQueryDto } from './dto/leads-query.dto';
export declare class LeadsController {
    private readonly leadsService;
    constructor(leadsService: LeadsService);
    findAll(query: LeadsQueryDto, user: any): Promise<{
        data: import("./entities/lead.entity").Lead[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string, user: any): Promise<import("./entities/lead.entity").Lead>;
    create(dto: CreateLeadDto, user: any): Promise<import("./entities/lead.entity").Lead>;
    update(id: string, dto: UpdateLeadDto, user: any): Promise<import("./entities/lead.entity").Lead>;
    remove(id: string, user: any): Promise<import("./entities/lead.entity").Lead>;
    convert(id: string, userId: string): Promise<{
        lead: import("./entities/lead.entity").Lead;
        contact: import("../contacts/entities/contact.entity").Contact;
        deal: import("../deals/entities/deal.entity").Deal;
    }>;
}
