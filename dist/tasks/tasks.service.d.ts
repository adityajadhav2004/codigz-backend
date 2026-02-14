import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
export declare class TasksService {
    private tasksRepo;
    constructor(tasksRepo: Repository<Task>);
    findAll(query: PaginationDto & {
        status?: string;
        priority?: string;
    }, user?: any): Promise<{
        data: Task[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string, user?: any): Promise<Task>;
    create(dto: CreateTaskDto, user?: any): Promise<Task>;
    update(id: string, dto: UpdateTaskDto, user?: any): Promise<Task>;
    remove(id: string, user?: any): Promise<Task>;
}
