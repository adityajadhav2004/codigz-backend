"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const core_1 = require("@nestjs/core");
const jwt_auth_guard_1 = require("./auth/guards/jwt-auth.guard");
const roles_guard_1 = require("./auth/guards/roles.guard");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const roles_module_1 = require("./roles/roles.module");
const companies_module_1 = require("./companies/companies.module");
const contacts_module_1 = require("./contacts/contacts.module");
const leads_module_1 = require("./leads/leads.module");
const deals_module_1 = require("./deals/deals.module");
const pipelines_module_1 = require("./pipelines/pipelines.module");
const activities_module_1 = require("./activities/activities.module");
const tasks_module_1 = require("./tasks/tasks.module");
const notes_module_1 = require("./notes/notes.module");
const tags_module_1 = require("./tags/tags.module");
const notifications_module_1 = require("./notifications/notifications.module");
const reports_module_1 = require("./reports/reports.module");
const settings_module_1 = require("./settings/settings.module");
const audit_logs_module_1 = require("./audit-logs/audit-logs.module");
const integrations_module_1 = require("./integrations/integrations.module");
const seed_module_1 = require("./seed/seed.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    type: 'postgres',
                    host: configService.get('DB_HOST', 'localhost'),
                    port: configService.get('DB_PORT', 5432),
                    username: configService.get('DB_USERNAME', 'postgres'),
                    password: configService.get('DB_PASSWORD', '123'),
                    database: configService.get('DB_NAME', 'codigz_crm'),
                    autoLoadEntities: true,
                    synchronize: true,
                    logging: false,
                }),
                inject: [config_1.ConfigService],
            }),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            roles_module_1.RolesModule,
            companies_module_1.CompaniesModule,
            contacts_module_1.ContactsModule,
            leads_module_1.LeadsModule,
            deals_module_1.DealsModule,
            pipelines_module_1.PipelinesModule,
            activities_module_1.ActivitiesModule,
            tasks_module_1.TasksModule,
            notes_module_1.NotesModule,
            tags_module_1.TagsModule,
            notifications_module_1.NotificationsModule,
            reports_module_1.ReportsModule,
            settings_module_1.SettingsModule,
            audit_logs_module_1.AuditLogsModule,
            integrations_module_1.IntegrationsModule,
            seed_module_1.SeedModule,
        ],
        providers: [
            {
                provide: core_1.APP_GUARD,
                useClass: jwt_auth_guard_1.JwtAuthGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: roles_guard_1.RolesGuard,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map