import { Company } from '../../companies/entities/company.entity';
import { User } from '../../users/entities/user.entity';
import { Tag } from '../../tags/entities/tag.entity';
export declare class Contact {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    position: string;
    customFields: Record<string, any>;
    company: Company;
    company_id: string;
    assignedUser: User;
    assigned_user_id: string;
    tags: Tag[];
    createdAt: Date;
    updatedAt: Date;
}
