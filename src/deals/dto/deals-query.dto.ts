import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class DealsQueryDto extends PaginationDto {
    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    pipeline_id?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    stage_id?: string;
}
