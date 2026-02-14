import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Role } from './entities/role.entity';
import { Permission } from './entities/permission.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
export declare class RolesService implements OnModuleInit {
    private rolesRepo;
    private permissionsRepo;
    constructor(rolesRepo: Repository<Role>, permissionsRepo: Repository<Permission>);
    onModuleInit(): Promise<void>;
    private seedPermissions;
    private seedRoles;
    findAll(): Promise<Role[]>;
    findOne(id: string): Promise<Role | null>;
    findByName(name: string): Promise<Role | null>;
    create(dto: CreateRoleDto): Promise<Role>;
    update(id: string, dto: UpdateRoleDto): Promise<Role | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
    findAllPermissions(): Promise<Permission[]>;
}
