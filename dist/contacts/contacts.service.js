"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const contact_entity_1 = require("./entities/contact.entity");
const tag_entity_1 = require("../tags/entities/tag.entity");
let ContactsService = class ContactsService {
    contactsRepo;
    tagsRepo;
    constructor(contactsRepo, tagsRepo) {
        this.contactsRepo = contactsRepo;
        this.tagsRepo = tagsRepo;
    }
    async findAll(query) {
        const { page = 1, limit = 10, search, sortBy = 'createdAt', sortOrder = 'DESC' } = query;
        const qb = this.contactsRepo
            .createQueryBuilder('contact')
            .leftJoinAndSelect('contact.company', 'company')
            .leftJoinAndSelect('contact.assignedUser', 'assignedUser')
            .leftJoinAndSelect('contact.tags', 'tags');
        if (search) {
            qb.where('contact.firstName ILIKE :search OR contact.lastName ILIKE :search OR contact.email ILIKE :search', { search: `%${search}%` });
        }
        qb.orderBy(`contact.${sortBy}`, sortOrder)
            .skip((page - 1) * limit)
            .take(limit);
        const [data, total] = await qb.getManyAndCount();
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    async findOne(id) {
        const contact = await this.contactsRepo.findOne({
            where: { id },
            relations: ['company', 'assignedUser', 'tags'],
        });
        if (!contact)
            throw new common_1.NotFoundException('Contact not found');
        return contact;
    }
    async create(dto) {
        const { tagIds, ...rest } = dto;
        const contact = this.contactsRepo.create(rest);
        if (tagIds?.length) {
            contact.tags = await this.tagsRepo.find({ where: { id: (0, typeorm_2.In)(tagIds) } });
        }
        return this.contactsRepo.save(contact);
    }
    async update(id, dto) {
        const contact = await this.findOne(id);
        const { tagIds, ...rest } = dto;
        Object.assign(contact, rest);
        if (tagIds) {
            contact.tags = await this.tagsRepo.find({ where: { id: (0, typeorm_2.In)(tagIds) } });
        }
        return this.contactsRepo.save(contact);
    }
    async remove(id) {
        const contact = await this.findOne(id);
        return this.contactsRepo.remove(contact);
    }
};
exports.ContactsService = ContactsService;
exports.ContactsService = ContactsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(contact_entity_1.Contact)),
    __param(1, (0, typeorm_1.InjectRepository)(tag_entity_1.Tag)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ContactsService);
//# sourceMappingURL=contacts.service.js.map