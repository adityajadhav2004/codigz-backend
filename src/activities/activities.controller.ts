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
import { ActivitiesService } from './activities.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Activities')
@ApiBearerAuth()
@Controller('activities')
export class ActivitiesController {
    constructor(private readonly activitiesService: ActivitiesService) { }

    @Get()
    @ApiOperation({ summary: 'Get all activities (paginated)' })
    findAll(@Query() query: PaginationDto, @CurrentUser() user: any) {
        return this.activitiesService.findAll(query, user);
    }

    @Get('entity/:entityType/:entityId')
    @ApiOperation({ summary: 'Get activities by related entity' })
    findByEntity(
        @Param('entityType') entityType: string,
        @Param('entityId') entityId: string,
        @CurrentUser() user: any,
    ) {
        return this.activitiesService.findByEntity(entityType, entityId, user);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get activity by ID' })
    findOne(@Param('id') id: string, @CurrentUser() user: any) {
        return this.activitiesService.findOne(id, user);
    }

    @Post()
    @ApiOperation({ summary: 'Create a new activity' })
    create(@Body() dto: CreateActivityDto, @CurrentUser() user: any) {
        return this.activitiesService.create(dto, user);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update an activity' })
    update(@Param('id') id: string, @Body() dto: UpdateActivityDto, @CurrentUser() user: any) {
        return this.activitiesService.update(id, dto, user);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete an activity' })
    remove(@Param('id') id: string, @CurrentUser() user: any) {
        return this.activitiesService.remove(id, user);
    }
}
