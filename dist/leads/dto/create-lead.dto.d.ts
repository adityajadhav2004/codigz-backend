import { LeadStatus } from '../entities/lead.entity';
export declare class CreateLeadDto {
    firstName: string;
    lastName: string;
    email?: string;
    phone?: string;
    status?: LeadStatus;
    source?: string;
    description?: string;
    estimatedValue?: number;
    company_id?: string;
    assigned_user_id?: string;
    companyName?: string;
}
