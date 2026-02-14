import { Repository } from 'typeorm';
import { Contact } from './entities/contact.entity';
import { Tag } from '../tags/entities/tag.entity';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
export declare class ContactsService {
    private contactsRepo;
    private tagsRepo;
    constructor(contactsRepo: Repository<Contact>, tagsRepo: Repository<Tag>);
    findAll(query: PaginationDto): Promise<{
        data: Contact[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<Contact>;
    create(dto: CreateContactDto): Promise<Contact>;
    update(id: string, dto: UpdateContactDto): Promise<Contact>;
    remove(id: string): Promise<Contact>;
}
