import { Contact } from '../../contacts/entities/contact.entity';
export declare class Company {
    id: string;
    name: string;
    industry: string;
    size: string;
    website: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    state: string;
    country: string;
    contacts: Contact[];
    createdAt: Date;
    updatedAt: Date;
}
