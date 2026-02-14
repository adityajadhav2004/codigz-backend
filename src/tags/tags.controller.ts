import { Controller, Get, Post, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { TagsService } from './tags.service';
import { CreateTagDto } from './dto/create-tag.dto';

@ApiTags('Tags')
@ApiBearerAuth()
@Controller('tags')
export class TagsController {
    constructor(private readonly tagsService: TagsService) { }

    @Get()
    @ApiOperation({ summary: 'Get all tags' })
    findAll() {
        return this.tagsService.findAll();
    }

    @Post()
    @ApiOperation({ summary: 'Create a new tag' })
    create(@Body() dto: CreateTagDto) {
        return this.tagsService.create(dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a tag' })
    remove(@Param('id') id: string) {
        return this.tagsService.remove(id);
    }
}
