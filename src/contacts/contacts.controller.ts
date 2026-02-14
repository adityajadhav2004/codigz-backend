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
import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@ApiTags('Contacts')
@ApiBearerAuth()
@Controller('contacts')
export class ContactsController {
    constructor(private readonly contactsService: ContactsService) { }

    @Get()
    @ApiOperation({ summary: 'Get all contacts (paginated)' })
    findAll(@Query() query: PaginationDto) {
        return this.contactsService.findAll(query);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get contact by ID' })
    findOne(@Param('id') id: string) {
        return this.contactsService.findOne(id);
    }

    @Post()
    @ApiOperation({ summary: 'Create a new contact' })
    create(@Body() dto: CreateContactDto) {
        return this.contactsService.create(dto);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a contact' })
    update(@Param('id') id: string, @Body() dto: UpdateContactDto) {
        return this.contactsService.update(id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a contact' })
    remove(@Param('id') id: string) {
        return this.contactsService.remove(id);
    }
}
