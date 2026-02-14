import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
export declare class NotesController {
    private readonly notesService;
    constructor(notesService: NotesService);
    findByEntity(entityType: string, entityId: string): Promise<import("./entities/note.entity").Note[]>;
    create(dto: CreateNoteDto, userId: string): Promise<import("./entities/note.entity").Note>;
    update(id: string, dto: UpdateNoteDto): Promise<import("./entities/note.entity").Note>;
    remove(id: string): Promise<import("./entities/note.entity").Note>;
}
