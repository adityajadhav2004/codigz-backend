import {
    IsString,
    IsOptional,
    IsEnum,
    IsDateString,
    IsBoolean,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ActivityType } from '../entities/activity.entity';

export class CreateActivityDto {
    @ApiProperty({ enum: ActivityType, example: ActivityType.CALL })
    @IsEnum(ActivityType)
    type: ActivityType;

    @ApiProperty({ example: 'Follow-up call with lead' })
    @IsString()
    title: string;

    @ApiPropertyOptional({ example: 'Discuss pricing and timeline' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiProperty({ example: '2026-02-15T10:00:00Z' })
    @IsDateString()
    scheduledAt: string;

    @ApiPropertyOptional({ default: false })
    @IsOptional()
    @IsBoolean()
    isCompleted?: boolean;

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
