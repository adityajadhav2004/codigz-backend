import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, In } from 'typeorm';
import { Contact } from './entities/contact.entity';
import { Tag } from '../tags/entities/tag.entity';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class ContactsService {
    constructor(
        @InjectRepository(Contact)
        private contactsRepo: Repository<Contact>,
        @InjectRepository(Tag)
        private tagsRepo: Repository<Tag>,
    ) { }

    async findAll(query: PaginationDto) {
        const { page = 1, limit = 10, search, sortBy = 'createdAt', sortOrder = 'DESC' } = query;
        const qb = this.contactsRepo
            .createQueryBuilder('contact')
            .leftJoinAndSelect('contact.company', 'company')
            .leftJoinAndSelect('contact.assignedUser', 'assignedUser')
            .leftJoinAndSelect('contact.tags', 'tags');

        if (search) {
            qb.where(
                'contact.firstName ILIKE :search OR contact.lastName ILIKE :search OR contact.email ILIKE :search',
                { search: `%${search}%` },
            );
        }

        qb.orderBy(`contact.${sortBy}`, sortOrder)
            .skip((page - 1) * limit)
            .take(limit);

        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    async findOne(id: string) {
        const contact = await this.contactsRepo.findOne({
            where: { id },
            relations: ['company', 'assignedUser', 'tags'],
        });
        if (!contact) throw new NotFoundException('Contact not found');
        return contact;
    }

    async create(dto: CreateContactDto) {
        const { tagIds, ...rest } = dto;
        const contact = this.contactsRepo.create(rest);

        if (tagIds?.length) {
            contact.tags = await this.tagsRepo.find({ where: { id: In(tagIds) } });
        }

        return this.contactsRepo.save(contact);
    }

    async update(id: string, dto: UpdateContactDto) {
        const contact = await this.findOne(id);
        const { tagIds, ...rest } = dto;
        Object.assign(contact, rest);

        if (tagIds) {
            contact.tags = await this.tagsRepo.find({ where: { id: In(tagIds) } });
        }

        return this.contactsRepo.save(contact);
    }

    async remove(id: string) {
        const contact = await this.findOne(id);
        return this.contactsRepo.remove(contact);
    }
}
