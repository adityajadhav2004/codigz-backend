import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Param,
    Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Notes')
@ApiBearerAuth()
@Controller('notes')
export class NotesController {
    constructor(private readonly notesService: NotesService) { }

    @Get(':entityType/:entityId')
    @ApiOperation({ summary: 'Get notes by entity (lead/deal/contact)' })
    findByEntity(
        @Param('entityType') entityType: string,
        @Param('entityId') entityId: string,
    ) {
        return this.notesService.findByEntity(entityType, entityId);
    }

    @Post()
    @ApiOperation({ summary: 'Create a note' })
    create(
        @Body() dto: CreateNoteDto,
        @CurrentUser('userId') userId: string,
    ) {
        return this.notesService.create(dto, userId);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a note' })
    update(@Param('id') id: string, @Body() dto: UpdateNoteDto) {
        return this.notesService.update(id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a note' })
    remove(@Param('id') id: string) {
        return this.notesService.remove(id);
    }
}
