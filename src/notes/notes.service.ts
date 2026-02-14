import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from './entities/note.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NotesService {
    constructor(
        @InjectRepository(Note)
        private notesRepo: Repository<Note>,
    ) { }

    async findByEntity(entityType: string, entityId: string) {
        return this.notesRepo.find({
            where: { entityType, entityId },
            relations: ['createdBy'],
            order: { createdAt: 'DESC' },
        });
    }

    async findOne(id: string) {
        const note = await this.notesRepo.findOne({
            where: { id },
            relations: ['createdBy'],
        });
        if (!note) throw new NotFoundException('Note not found');
        return note;
    }

    async create(dto: CreateNoteDto, userId: string) {
        const note = this.notesRepo.create({ ...dto, created_by_id: userId });
        return this.notesRepo.save(note);
    }

    async update(id: string, dto: UpdateNoteDto) {
        const note = await this.findOne(id);
        Object.assign(note, dto);
        return this.notesRepo.save(note);
    }

    async remove(id: string) {
        const note = await this.findOne(id);
        return this.notesRepo.remove(note);
    }
}
