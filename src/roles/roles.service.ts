import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Role } from './entities/role.entity';
import { Permission } from './entities/permission.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

const DEFAULT_PERMISSIONS = [
    { name: 'create_lead', description: 'Create new leads' },
    { name: 'edit_lead', description: 'Edit existing leads' },
    { name: 'delete_lead', description: 'Delete leads' },
    { name: 'assign_lead', description: 'Assign leads to users' },
    { name: 'create_deal', description: 'Create new deals' },
    { name: 'edit_deal', description: 'Edit existing deals' },
    { name: 'delete_deal', description: 'Delete deals' },
    { name: 'create_contact', description: 'Create new contacts' },
    { name: 'edit_contact', description: 'Edit existing contacts' },
    { name: 'delete_contact', description: 'Delete contacts' },
    { name: 'view_reports', description: 'View reports and analytics' },
    { name: 'manage_users', description: 'Manage user accounts' },
    { name: 'manage_settings', description: 'Manage system settings' },
    { name: 'view_audit_logs', description: 'View audit logs' },
    { name: 'manage_pipelines', description: 'Manage sales pipelines' },
];

const DEFAULT_ROLES = [
    {
        name: 'Admin',
        description: 'Full access to all features',
        permissions: DEFAULT_PERMISSIONS.map((p) => p.name),
    },
    {
        name: 'Manager',
        description: 'Manage team and view reports',
        permissions: [
            'create_lead', 'edit_lead', 'assign_lead',
            'create_deal', 'edit_deal',
            'create_contact', 'edit_contact',
            'view_reports', 'manage_pipelines',
        ],
    },
    {
        name: 'Sales Agent',
        description: 'Handle leads and deals',
        permissions: [
            'create_lead', 'edit_lead',
            'create_deal', 'edit_deal',
            'create_contact', 'edit_contact',
        ],
    },
    {
        name: 'Support',
        description: 'View contacts and deals',
        permissions: ['create_contact', 'edit_contact'],
    },
];

@Injectable()
export class RolesService implements OnModuleInit {
    constructor(
        @InjectRepository(Role)
        private rolesRepo: Repository<Role>,
        @InjectRepository(Permission)
        private permissionsRepo: Repository<Permission>,
    ) { }

    async onModuleInit() {
        await this.seedPermissions();
        await this.seedRoles();
    }

    private async seedPermissions() {
        for (const perm of DEFAULT_PERMISSIONS) {
            const exists = await this.permissionsRepo.findOne({
                where: { name: perm.name },
            });
            if (!exists) {
                await this.permissionsRepo.save(this.permissionsRepo.create(perm));
            }
        }
    }

    private async seedRoles() {
        for (const roleDef of DEFAULT_ROLES) {
            const exists = await this.rolesRepo.findOne({
                where: { name: roleDef.name },
            });
            if (!exists) {
                const permissions = await this.permissionsRepo.find({
                    where: { name: In(roleDef.permissions) },
                });
                const role = this.rolesRepo.create({
                    name: roleDef.name,
                    description: roleDef.description,
                    permissions,
                });
                await this.rolesRepo.save(role);
            }
        }
    }

    async findAll() {
        return this.rolesRepo.find({ relations: ['permissions'] });
    }

    async findOne(id: string) {
        return this.rolesRepo.findOne({
            where: { id },
            relations: ['permissions'],
        });
    }

    async findByName(name: string) {
        return this.rolesRepo.findOne({
            where: { name },
            relations: ['permissions'],
        });
    }

    async create(dto: CreateRoleDto) {
        const role = this.rolesRepo.create({
            name: dto.name,
            description: dto.description,
        });

        if (dto.permissionNames?.length) {
            role.permissions = await this.permissionsRepo.find({
                where: { name: In(dto.permissionNames) },
            });
        }

        return this.rolesRepo.save(role);
    }

    async update(id: string, dto: UpdateRoleDto) {
        const role = await this.findOne(id);
        if (!role) return null;

        if (dto.name) role.name = dto.name;
        if (dto.description) role.description = dto.description;

        if (dto.permissionNames) {
            role.permissions = await this.permissionsRepo.find({
                where: { name: In(dto.permissionNames) },
            });
        }

        return this.rolesRepo.save(role);
    }

    async remove(id: string) {
        return this.rolesRepo.delete(id);
    }

    async findAllPermissions() {
        return this.permissionsRepo.find();
    }
}
