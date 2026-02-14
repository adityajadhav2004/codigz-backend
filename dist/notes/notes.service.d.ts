import { Repository } from 'typeorm';
import { Note } from './entities/note.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
export declare class NotesService {
    private notesRepo;
    constructor(notesRepo: Repository<Note>);
    findByEntity(entityType: string, entityId: string): Promise<Note[]>;
    findOne(id: string): Promise<Note>;
    create(dto: CreateNoteDto, userId: string): Promise<Note>;
    update(id: string, dto: UpdateNoteDto): Promise<Note>;
    remove(id: string): Promise<Note>;
}
