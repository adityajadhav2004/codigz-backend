import { Company } from '../../companies/entities/company.entity';
import { User } from '../../users/entities/user.entity';
export declare enum LeadStatus {
    NEW = "New",
    CONTACTED = "Contacted",
    QUALIFIED = "Qualified",
    CONVERTED = "Converted",
    LOST = "Lost"
}
export declare class Lead {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    status: LeadStatus;
    source: string;
    description: string;
    estimatedValue: number;
    company: Company;
    company_id: string;
    assignedUser: User | null;
    assigned_user_id: string;
    convertedContactId: string;
    convertedDealId: string;
    createdAt: Date;
    updatedAt: Date;
}
