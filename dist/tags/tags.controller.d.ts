import { TagsService } from './tags.service';
import { CreateTagDto } from './dto/create-tag.dto';
export declare class TagsController {
    private readonly tagsService;
    constructor(tagsService: TagsService);
    findAll(): Promise<import("./entities/tag.entity").Tag[]>;
    create(dto: CreateTagDto): Promise<import("./entities/tag.entity").Tag>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
