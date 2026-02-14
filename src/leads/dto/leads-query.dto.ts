import { IsOptional, IsString, IsEnum } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { LeadStatus } from '../entities/lead.entity';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class LeadsQueryDto extends PaginationDto {
    @ApiPropertyOptional({ enum: LeadStatus })
    @IsOptional()
    @IsEnum(LeadStatus)
    status?: LeadStatus;
}
