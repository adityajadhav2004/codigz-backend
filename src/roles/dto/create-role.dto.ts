import { IsString, IsOptional, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRoleDto {
    @ApiProperty({ example: 'Sales Agent' })
    @IsString()
    name: string;

    @ApiPropertyOptional({ example: 'Handles sales and lead management' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({
        example: ['create_lead', 'edit_deal'],
        type: [String],
    })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    permissionNames?: string[];
}
