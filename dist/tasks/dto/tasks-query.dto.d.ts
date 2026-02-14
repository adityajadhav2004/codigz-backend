import { PaginationDto } from '../../common/dto/pagination.dto';
export declare class TasksQueryDto extends PaginationDto {
    status?: string;
    priority?: string;
}
