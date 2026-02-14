import { PaginationDto } from '../../common/dto/pagination.dto';
import { LeadStatus } from '../entities/lead.entity';
export declare class LeadsQueryDto extends PaginationDto {
    status?: LeadStatus;
}
