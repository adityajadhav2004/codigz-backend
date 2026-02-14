import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tag } from './entities/tag.entity';
import { CreateTagDto } from './dto/create-tag.dto';

@Injectable()
export class TagsService {
    constructor(
        @InjectRepository(Tag)
        private tagsRepo: Repository<Tag>,
    ) { }

    async findAll() {
        return this.tagsRepo.find({ order: { name: 'ASC' } });
    }

    async findOne(id: string) {
        return this.tagsRepo.findOne({ where: { id } });
    }

    async create(dto: CreateTagDto) {
        const tag = this.tagsRepo.create(dto);
        return this.tagsRepo.save(tag);
    }

    async remove(id: string) {
        return this.tagsRepo.delete(id);
    }
}
