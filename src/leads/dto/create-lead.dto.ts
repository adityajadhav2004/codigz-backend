import {
    IsString,
    IsEmail,
    IsOptional,
    IsEnum,
    IsNumber,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LeadStatus } from '../entities/lead.entity';

export class CreateLeadDto {
    @ApiProperty({ example: 'Rahul' })
    @IsString()
    firstName: string;

    @ApiProperty({ example: 'Sharma' })
    @IsString()
    lastName: string;

    @ApiPropertyOptional({ example: 'rahul@example.com' })
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiPropertyOptional({ example: '+919876543210' })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({ enum: LeadStatus, default: LeadStatus.NEW })
    @IsOptional()
    @IsEnum(LeadStatus)
    status?: LeadStatus;

    @ApiPropertyOptional({ example: 'Website' })
    @IsOptional()
    @IsString()
    source?: string;

    @ApiPropertyOptional({ example: 'Interested in enterprise plan' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ example: 50000 })
    @IsOptional()
    @IsNumber()
    estimatedValue?: number;

    @ApiPropertyOptional({ description: 'Company ID' })
    @IsOptional()
    @IsString()
    company_id?: string;

    @ApiPropertyOptional({ description: 'Assigned User ID' })
    @IsOptional()
    @IsString()
    assigned_user_id?: string;

    @ApiPropertyOptional({ description: 'Company Name (if ID not known)' })
    @IsOptional()
    @IsString()
    companyName?: string;
}
