"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const seed_service_1 = require("./seed.service");
const seed_controller_1 = require("./seed.controller");
const user_entity_1 = require("../users/entities/user.entity");
const company_entity_1 = require("../companies/entities/company.entity");
const contact_entity_1 = require("../contacts/entities/contact.entity");
const lead_entity_1 = require("../leads/entities/lead.entity");
const deal_entity_1 = require("../deals/entities/deal.entity");
const activity_entity_1 = require("../activities/entities/activity.entity");
const task_entity_1 = require("../tasks/entities/task.entity");
const note_entity_1 = require("../notes/entities/note.entity");
const tag_entity_1 = require("../tags/entities/tag.entity");
const pipeline_entity_1 = require("../pipelines/entities/pipeline.entity");
const stage_entity_1 = require("../pipelines/entities/stage.entity");
const notification_entity_1 = require("../notifications/entities/notification.entity");
let SeedModule = class SeedModule {
};
exports.SeedModule = SeedModule;
exports.SeedModule = SeedModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                user_entity_1.User, company_entity_1.Company, contact_entity_1.Contact, lead_entity_1.Lead, deal_entity_1.Deal, activity_entity_1.Activity, task_entity_1.Task, note_entity_1.Note, tag_entity_1.Tag, pipeline_entity_1.Pipeline, stage_entity_1.Stage, notification_entity_1.Notification
            ]),
        ],
        controllers: [seed_controller_1.SeedController],
        providers: [seed_service_1.SeedService],
    })
], SeedModule);
//# sourceMappingURL=seed.module.js.map