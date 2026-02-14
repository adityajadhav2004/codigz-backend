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
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { TasksQueryDto } from './dto/tasks-query.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Tasks')
@ApiBearerAuth()
@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Get()
    @ApiOperation({ summary: 'Get all tasks (paginated)' })
    @ApiQuery({ name: 'status', required: false })
    @ApiQuery({ name: 'priority', required: false })
    findAll(
        @Query() query: TasksQueryDto,
        @CurrentUser() user: any,
    ) {
        return this.tasksService.findAll(query, user);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get task by ID' })
    findOne(@Param('id') id: string, @CurrentUser() user: any) {
        return this.tasksService.findOne(id, user);
    }

    @Post()
    @ApiOperation({ summary: 'Create a new task' })
    create(
        @Body() dto: CreateTaskDto,
        @CurrentUser() user: any,
    ) {
        return this.tasksService.create(dto, user);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a task' })
    update(@Param('id') id: string, @Body() dto: UpdateTaskDto, @CurrentUser() user: any) {
        return this.tasksService.update(id, dto, user);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a task' })
    remove(@Param('id') id: string, @CurrentUser() user: any) {
        return this.tasksService.remove(id, user);
    }
}
