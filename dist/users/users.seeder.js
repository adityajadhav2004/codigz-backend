"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var UsersSeeder_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersSeeder = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = __importStar(require("bcrypt"));
const user_entity_1 = require("./entities/user.entity");
const roles_service_1 = require("../roles/roles.service");
let UsersSeeder = UsersSeeder_1 = class UsersSeeder {
    usersRepo;
    rolesService;
    logger = new common_1.Logger(UsersSeeder_1.name);
    constructor(usersRepo, rolesService) {
        this.usersRepo = usersRepo;
        this.rolesService = rolesService;
    }
    async onModuleInit() {
        await this.seedDefaultUsers();
    }
    async seedDefaultUsers() {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const defaultUsers = [
            {
                firstName: 'Admin',
                lastName: 'User',
                email: 'admin@admin.com',
                password: '12345678',
                roleName: 'Admin',
            },
            {
                firstName: 'Sales',
                lastName: 'Agent',
                email: 'user@user.com',
                password: '12345678',
                roleName: 'Sales Agent',
            },
        ];
        for (const userData of defaultUsers) {
            const exists = await this.usersRepo.findOne({
                where: { email: userData.email },
            });
            const role = await this.rolesService.findByName(userData.roleName);
            if (!role) {
                this.logger.warn(`⚠️ Role ${userData.roleName} not found, skipping user ${userData.email}`);
                continue;
            }
            this.logger.log(`🔍 Found role: ${role.name} (ID: ${role.id}) for user ${userData.email}`);
            const hashedPassword = await bcrypt.hash(userData.password, 10);
            if (!exists) {
                const user = this.usersRepo.create({
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    email: userData.email,
                    password: hashedPassword,
                    isActive: true,
                    role_id: role.id,
                });
                await this.usersRepo.save(user);
                this.logger.log(`✅ Seeded user: ${userData.email} (${userData.roleName}) with role ID: ${role.id}`);
            }
            else {
                exists.password = hashedPassword;
                exists.role_id = role.id;
                await this.usersRepo.save(exists);
                this.logger.log(`🔄 Updated user: ${userData.email} with role: ${userData.roleName} (ID: ${role.id})`);
            }
        }
    }
};
exports.UsersSeeder = UsersSeeder;
exports.UsersSeeder = UsersSeeder = UsersSeeder_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        roles_service_1.RolesService])
], UsersSeeder);
//# sourceMappingURL=users.seeder.js.map