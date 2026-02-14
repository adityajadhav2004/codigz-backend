import {
    IsString,
    IsOptional,
    IsNumber,
    IsDateString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateDealDto {
    @ApiProperty({ example: 'Enterprise License Deal' })
    @IsString()
    title: string;

    @ApiPropertyOptional({ example: 50000 })
    @IsOptional()
    @IsNumber()
    value?: number;

    @ApiPropertyOptional({ example: 50 })
    @IsOptional()
    @IsNumber()
    probability?: number;

    @ApiPropertyOptional({ example: '2026-06-30' })
    @IsOptional()
    @IsDateString()
    expectedCloseDate?: string;

    @ApiPropertyOptional({ example: 'Big enterprise deal' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ description: 'Stage ID' })
    @IsOptional()
    @IsString()
    stage_id?: string;

    @ApiPropertyOptional({ description: 'Pipeline ID' })
    @IsOptional()
    @IsString()
    pipeline_id?: string;

    @ApiPropertyOptional({ description: 'Contact ID' })
    @IsOptional()
    @IsString()
    contact_id?: string;

    @ApiPropertyOptional({ description: 'Company ID' })
    @IsOptional()
    @IsString()
    company_id?: string;

    @ApiPropertyOptional({ description: 'Owner (User) ID' })
    @IsOptional()
    @IsString()
    owner_id?: string;
}
