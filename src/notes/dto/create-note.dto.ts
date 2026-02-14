import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateNoteDto {
    @ApiProperty({ example: 'Client mentioned interest in premium tier' })
    @IsString()
    content: string;

    @ApiProperty({ example: 'lead', description: 'lead | deal | contact' })
    @IsString()
    entityType: string;

    @ApiProperty({ description: 'Entity ID (UUID)' })
    @IsString()
    entityId: string;
}
