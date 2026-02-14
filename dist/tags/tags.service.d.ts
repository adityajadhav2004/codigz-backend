import { Repository } from 'typeorm';
import { Tag } from './entities/tag.entity';
import { CreateTagDto } from './dto/create-tag.dto';
export declare class TagsService {
    private tagsRepo;
    constructor(tagsRepo: Repository<Tag>);
    findAll(): Promise<Tag[]>;
    findOne(id: string): Promise<Tag | null>;
    create(dto: CreateTagDto): Promise<Tag>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
