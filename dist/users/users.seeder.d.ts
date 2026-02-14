import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { RolesService } from '../roles/roles.service';
export declare class UsersSeeder implements OnModuleInit {
    private usersRepo;
    private rolesService;
    private readonly logger;
    constructor(usersRepo: Repository<User>, rolesService: RolesService);
    onModuleInit(): Promise<void>;
    private seedDefaultUsers;
}
