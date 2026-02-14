import {
    IsString,
    IsOptional,
    IsEnum,
    IsDateString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TaskPriority, TaskStatus } from '../entities/task.entity';

export class CreateTaskDto {
    @ApiProperty({ example: 'Send proposal to client' })
    @IsString()
    title: string;

    @ApiPropertyOptional({ example: 'Prepare and send the Q2 proposal' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ example: '2026-02-20' })
    @IsOptional()
    @IsDateString()
    dueDate?: string;

    @ApiPropertyOptional({ enum: TaskPriority, default: TaskPriority.MEDIUM })
    @IsOptional()
    @IsEnum(TaskPriority)
    priority?: TaskPriority;

    @ApiPropertyOptional({ enum: TaskStatus, default: TaskStatus.TODO })
    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @ApiPropertyOptional({ example: 'deal' })
    @IsOptional()
    @IsString()
    relatedEntityType?: string;

    @ApiPropertyOptional({ description: 'Related entity ID' })
    @IsOptional()
    @IsString()
    relatedEntityId?: string;

    @ApiPropertyOptional({ description: 'Assigned User ID' })
    @IsOptional()
    @IsString()
    assigned_user_id?: string;
}
