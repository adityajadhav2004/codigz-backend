import {
    IsString,
    IsEmail,
    IsOptional,
    IsObject,
    IsArray,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateContactDto {
    @ApiProperty({ example: 'Jane' })
    @IsString()
    firstName: string;

    @ApiProperty({ example: 'Smith' })
    @IsString()
    lastName: string;

    @ApiPropertyOptional({ example: 'jane@acme.com' })
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiPropertyOptional({ example: '+919876543210' })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({ example: 'Marketing Director' })
    @IsOptional()
    @IsString()
    position?: string;

    @ApiPropertyOptional({ description: 'Company ID' })
    @IsOptional()
    @IsString()
    company_id?: string;

    @ApiPropertyOptional({ description: 'Assigned User ID' })
    @IsOptional()
    @IsString()
    assigned_user_id?: string;

    @ApiPropertyOptional({ description: 'Array of tag IDs' })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    tagIds?: string[];

    @ApiPropertyOptional({ example: { industry: 'SaaS', source: 'webinar' } })
    @IsOptional()
    @IsObject()
    customFields?: Record<string, any>;
}
