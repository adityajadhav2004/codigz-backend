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
import { DealsService } from './deals.service';
import { CreateDealDto } from './dto/create-deal.dto';
import { UpdateDealDto } from './dto/update-deal.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { DealsQueryDto } from './dto/deals-query.dto';

import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Deals')
@ApiBearerAuth()
@Controller('deals')
export class DealsController {
    constructor(private readonly dealsService: DealsService) { }

    @Get()
    @ApiOperation({ summary: 'Get all deals (paginated)' })
    @ApiQuery({ name: 'pipeline_id', required: false })
    @ApiQuery({ name: 'stage_id', required: false })
    findAll(
        @Query() query: DealsQueryDto,
        @CurrentUser() user: any,
    ) {
        return this.dealsService.findAll(query, user);
    }

    @Get('by-stage/:pipelineId')
    @ApiOperation({ summary: 'Get deals grouped by stage (for Kanban)' })
    getDealsByStage(@Param('pipelineId') pipelineId: string, @CurrentUser() user: any) {
        return this.dealsService.getDealsByStage(pipelineId, user);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get deal by ID' })
    findOne(@Param('id') id: string, @CurrentUser() user: any) {
        return this.dealsService.findOne(id, user);
    }

    @Post()
    @ApiOperation({ summary: 'Create a new deal' })
    create(@Body() dto: CreateDealDto, @CurrentUser() user: any) {
        return this.dealsService.create(dto, user);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a deal' })
    update(@Param('id') id: string, @Body() dto: UpdateDealDto, @CurrentUser() user: any) {
        return this.dealsService.update(id, dto, user);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a deal' })
    remove(@Param('id') id: string, @CurrentUser() user: any) {
        return this.dealsService.remove(id, user);
    }
}
