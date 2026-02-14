import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTagDto {
    @ApiProperty({ example: 'hot lead' })
    @IsString()
    name: string;

    @ApiPropertyOptional({ example: '#ff5733' })
    @IsOptional()
    @IsString()
    color?: string;
}
