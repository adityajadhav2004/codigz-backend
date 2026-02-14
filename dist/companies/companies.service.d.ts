import { Repository } from 'typeorm';
import { Company } from './entities/company.entity';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
export declare class CompaniesService {
    private companiesRepo;
    constructor(companiesRepo: Repository<Company>);
    findAll(query: PaginationDto): Promise<{
        data: Company[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<Company>;
    findByName(name: string): Promise<Company | null>;
    create(dto: CreateCompanyDto): Promise<Company>;
    update(id: string, dto: UpdateCompanyDto): Promise<Company>;
    remove(id: string): Promise<Company>;
}
