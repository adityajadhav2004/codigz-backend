import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSettingDto {
    @ApiProperty({ example: 'company_name' })
    @IsString()
    key: string;

    @ApiProperty({ example: 'Codigz' })
    @IsString()
    value: string;

    @ApiPropertyOptional({ example: 'Organization name' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ example: 'general' })
    @IsOptional()
    @IsString()
    group?: string;
}
