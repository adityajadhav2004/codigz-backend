import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateNotificationDto {
    @ApiProperty({ example: 'lead_assigned' })
    @IsString()
    type: string;

    @ApiProperty({ example: 'New Lead Assigned' })
    @IsString()
    title: string;

    @ApiPropertyOptional({ example: 'You have been assigned a new lead: Rahul Sharma' })
    @IsOptional()
    @IsString()
    message?: string;

    @ApiPropertyOptional({ example: '/leads/uuid-here' })
    @IsOptional()
    @IsString()
    link?: string;

    @ApiProperty({ description: 'Target User ID' })
    @IsString()
    user_id: string;
}
