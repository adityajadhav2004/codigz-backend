export declare class CreateContactDto {
    firstName: string;
    lastName: string;
    email?: string;
    phone?: string;
    position?: string;
    company_id?: string;
    assigned_user_id?: string;
    tagIds?: string[];
    customFields?: Record<string, any>;
}
