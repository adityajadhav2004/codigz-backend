import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCompanyDto {
    @ApiProperty({ example: 'Acme Corporation' })
    @IsString()
    name: string;

    @ApiPropertyOptional({ example: 'Technology' })
    @IsOptional()
    @IsString()
    industry?: string;

    @ApiPropertyOptional({ example: '50-200' })
    @IsOptional()
    @IsString()
    size?: string;

    @ApiPropertyOptional({ example: 'https://acme.com' })
    @IsOptional()
    @IsString()
    website?: string;

    @ApiPropertyOptional({ example: '+919876543210' })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({ example: 'info@acme.com' })
    @IsOptional()
    @IsString()
    email?: string;

    @ApiPropertyOptional({ example: '123 Business St' })
    @IsOptional()
    @IsString()
    address?: string;

    @ApiPropertyOptional({ example: 'Mumbai' })
    @IsOptional()
    @IsString()
    city?: string;

    @ApiPropertyOptional({ example: 'Maharashtra' })
    @IsOptional()
    @IsString()
    state?: string;

    @ApiPropertyOptional({ example: 'India' })
    @IsOptional()
    @IsString()
    country?: string;
}
