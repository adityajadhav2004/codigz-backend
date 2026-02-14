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
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { LeadsService } from './leads.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { LeadsQueryDto } from './dto/leads-query.dto';
import { LeadStatus } from './entities/lead.entity';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Leads')
@ApiBearerAuth()
@Controller('leads')
export class LeadsController {
    constructor(private readonly leadsService: LeadsService) { }

    @Get()
    @ApiOperation({ summary: 'Get all leads (paginated)' })
    @ApiQuery({ name: 'status', required: false, enum: LeadStatus })
    findAll(
        @Query() query: LeadsQueryDto,
        @CurrentUser() user: any,
    ) {
        return this.leadsService.findAll(query, user);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get lead by ID' })
    findOne(@Param('id') id: string, @CurrentUser() user: any) {
        return this.leadsService.findOne(id, user);
    }

    @Post()
    @ApiOperation({ summary: 'Create a new lead' })
    create(@Body() dto: CreateLeadDto, @CurrentUser() user: any) {
        return this.leadsService.create(dto, user);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a lead' })
    update(@Param('id') id: string, @Body() dto: UpdateLeadDto, @CurrentUser() user: any) {
        return this.leadsService.update(id, dto, user);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a lead' })
    remove(@Param('id') id: string, @CurrentUser() user: any) {
        return this.leadsService.remove(id, user);
    }

    @Post(':id/convert')
    @ApiOperation({ summary: 'Convert lead to contact + deal' })
    convert(
        @Param('id') id: string,
        @CurrentUser('userId') userId: string,
    ) {
        return this.leadsService.convert(id, userId);
    }
}
