import { IsString, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateNoteDto {
    @ApiPropertyOptional({ example: 'Updated note content' })
    @IsOptional()
    @IsString()
    content?: string;
}
