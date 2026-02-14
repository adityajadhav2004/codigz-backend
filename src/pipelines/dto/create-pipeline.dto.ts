import { IsString, IsOptional, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePipelineDto {
    @ApiProperty({ example: 'B2B Sales Pipeline' })
    @IsString()
    name: string;

    @ApiPropertyOptional({
        example: [
            { name: 'Lead', order: 1, probability: 10 },
            { name: 'Qualified', order: 2, probability: 25 },
            { name: 'Demo', order: 3, probability: 50 },
            { name: 'Proposal', order: 4, probability: 75 },
            { name: 'Won', order: 5, probability: 100 },
            { name: 'Lost', order: 6, probability: 0 },
        ],
    })
    @IsOptional()
    @IsArray()
    stages?: { name: string; order: number; probability: number }[];
}
