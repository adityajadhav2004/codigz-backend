import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
export declare class ContactsController {
    private readonly contactsService;
    constructor(contactsService: ContactsService);
    findAll(query: PaginationDto): Promise<{
        data: import("./entities/contact.entity").Contact[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<import("./entities/contact.entity").Contact>;
    create(dto: CreateContactDto): Promise<import("./entities/contact.entity").Contact>;
    update(id: string, dto: UpdateContactDto): Promise<import("./entities/contact.entity").Contact>;
    remove(id: string): Promise<import("./entities/contact.entity").Contact>;
}
