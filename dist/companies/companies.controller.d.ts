import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
export declare class CompaniesController {
    private readonly companiesService;
    constructor(companiesService: CompaniesService);
    findAll(query: PaginationDto): Promise<{
        data: import("./entities/company.entity").Company[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<import("./entities/company.entity").Company>;
    create(dto: CreateCompanyDto): Promise<import("./entities/company.entity").Company>;
    update(id: string, dto: UpdateCompanyDto): Promise<import("./entities/company.entity").Company>;
    remove(id: string): Promise<import("./entities/company.entity").Company>;
}
