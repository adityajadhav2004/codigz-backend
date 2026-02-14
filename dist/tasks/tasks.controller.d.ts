import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TasksQueryDto } from './dto/tasks-query.dto';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    findAll(query: TasksQueryDto, user: any): Promise<{
        data: import("./entities/task.entity").Task[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string, user: any): Promise<import("./entities/task.entity").Task>;
    create(dto: CreateTaskDto, user: any): Promise<import("./entities/task.entity").Task>;
    update(id: string, dto: UpdateTaskDto, user: any): Promise<import("./entities/task.entity").Task>;
    remove(id: string, user: any): Promise<import("./entities/task.entity").Task>;
}
