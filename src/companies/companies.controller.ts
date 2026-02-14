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
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@ApiTags('Companies')
@ApiBearerAuth()
@Controller('companies')
export class CompaniesController {
    constructor(private readonly companiesService: CompaniesService) { }

    @Get()
    @ApiOperation({ summary: 'Get all companies (paginated)' })
    findAll(@Query() query: PaginationDto) {
        return this.companiesService.findAll(query);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get company by ID' })
    findOne(@Param('id') id: string) {
        return this.companiesService.findOne(id);
    }

    @Post()
    @ApiOperation({ summary: 'Create a new company' })
    create(@Body() dto: CreateCompanyDto) {
        return this.companiesService.create(dto);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a company' })
    update(@Param('id') id: string, @Body() dto: UpdateCompanyDto) {
        return this.companiesService.update(id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a company' })
    remove(@Param('id') id: string) {
        return this.companiesService.remove(id);
    }
}
