"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const role_entity_1 = require("./entities/role.entity");
const permission_entity_1 = require("./entities/permission.entity");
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
let RolesService = class RolesService {
    rolesRepo;
    permissionsRepo;
    constructor(rolesRepo, permissionsRepo) {
        this.rolesRepo = rolesRepo;
        this.permissionsRepo = permissionsRepo;
    }
    async onModuleInit() {
        await this.seedPermissions();
        await this.seedRoles();
    }
    async seedPermissions() {
        for (const perm of DEFAULT_PERMISSIONS) {
            const exists = await this.permissionsRepo.findOne({
                where: { name: perm.name },
            });
            if (!exists) {
                await this.permissionsRepo.save(this.permissionsRepo.create(perm));
            }
        }
    }
    async seedRoles() {
        for (const roleDef of DEFAULT_ROLES) {
            const exists = await this.rolesRepo.findOne({
                where: { name: roleDef.name },
            });
            if (!exists) {
                const permissions = await this.permissionsRepo.find({
                    where: { name: (0, typeorm_2.In)(roleDef.permissions) },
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
    async findOne(id) {
        return this.rolesRepo.findOne({
            where: { id },
            relations: ['permissions'],
        });
    }
    async findByName(name) {
        return this.rolesRepo.findOne({
            where: { name },
            relations: ['permissions'],
        });
    }
    async create(dto) {
        const role = this.rolesRepo.create({
            name: dto.name,
            description: dto.description,
        });
        if (dto.permissionNames?.length) {
            role.permissions = await this.permissionsRepo.find({
                where: { name: (0, typeorm_2.In)(dto.permissionNames) },
            });
        }
        return this.rolesRepo.save(role);
    }
    async update(id, dto) {
        const role = await this.findOne(id);
        if (!role)
            return null;
        if (dto.name)
            role.name = dto.name;
        if (dto.description)
            role.description = dto.description;
        if (dto.permissionNames) {
            role.permissions = await this.permissionsRepo.find({
                where: { name: (0, typeorm_2.In)(dto.permissionNames) },
            });
        }
        return this.rolesRepo.save(role);
    }
    async remove(id) {
        return this.rolesRepo.delete(id);
    }
    async findAllPermissions() {
        return this.permissionsRepo.find();
    }
};
exports.RolesService = RolesService;
exports.RolesService = RolesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(role_entity_1.Role)),
    __param(1, (0, typeorm_1.InjectRepository)(permission_entity_1.Permission)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], RolesService);
//# sourceMappingURL=roles.service.js.map