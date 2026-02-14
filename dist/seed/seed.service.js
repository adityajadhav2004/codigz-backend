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
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../users/entities/user.entity");
const company_entity_1 = require("../companies/entities/company.entity");
const contact_entity_1 = require("../contacts/entities/contact.entity");
const lead_entity_1 = require("../leads/entities/lead.entity");
const deal_entity_1 = require("../deals/entities/deal.entity");
const activity_entity_1 = require("../activities/entities/activity.entity");
const task_entity_1 = require("../tasks/entities/task.entity");
const note_entity_1 = require("../notes/entities/note.entity");
const pipeline_entity_1 = require("../pipelines/entities/pipeline.entity");
const stage_entity_1 = require("../pipelines/entities/stage.entity");
const notification_entity_1 = require("../notifications/entities/notification.entity");
let SeedService = class SeedService {
    userRepo;
    companyRepo;
    contactRepo;
    leadRepo;
    dealRepo;
    activityRepo;
    taskRepo;
    noteRepo;
    pipelineRepo;
    stageRepo;
    notificationRepo;
    constructor(userRepo, companyRepo, contactRepo, leadRepo, dealRepo, activityRepo, taskRepo, noteRepo, pipelineRepo, stageRepo, notificationRepo) {
        this.userRepo = userRepo;
        this.companyRepo = companyRepo;
        this.contactRepo = contactRepo;
        this.leadRepo = leadRepo;
        this.dealRepo = dealRepo;
        this.activityRepo = activityRepo;
        this.taskRepo = taskRepo;
        this.noteRepo = noteRepo;
        this.pipelineRepo = pipelineRepo;
        this.stageRepo = stageRepo;
        this.notificationRepo = notificationRepo;
    }
    async seed() {
        console.log('Seeding data...');
        const users = await this.userRepo.find({
            where: [
                { email: 'admin@admin.com' },
                { email: 'adityajadhav052004@gmail.com' },
                { email: 'user@user.com' }
            ],
            relations: ['role']
        });
        if (users.length === 0) {
            console.log('No users found. Please run initial seed first.');
            return { message: 'No users found' };
        }
        console.log(`Found ${users.length} users for lead distribution`);
        const admin = users.find(u => u.role?.name === 'Admin') || users[0];
        const industries = ['Technology', 'Finance', 'Healthcare', 'Retail', 'Education', 'Real Estate', 'Manufacturing', 'Consulting'];
        const companyNames = [
            'TechFlow Solutions', 'Nexus Dynamics', 'Apex Innovations', 'Zenith Corp', 'Quantum Systems',
            'Fusion Labs', 'Velocity Ventures', 'Echo Enterprises', 'Starlight Global', 'Vertex Industries',
            'Horizon Groups', 'Oasis Technologies', 'Pinnacle Systems', 'Vanguard Corp', 'Summit Solutions',
            'Beacon Industries', 'Sierra Logistics', 'Delta Dynamics', 'Omega Systems', 'Alpha Corp'
        ];
        const companies = [];
        for (const name of companyNames) {
            const existing = await this.companyRepo.findOne({ where: { name } });
            if (!existing) {
                const company = this.companyRepo.create({
                    name,
                    industry: industries[Math.floor(Math.random() * industries.length)],
                    size: ['1-10', '11-50', '51-200', '201-500', '500+'][Math.floor(Math.random() * 5)],
                    website: `https://${name.toLowerCase().replace(' ', '')}.com`,
                    email: `info@${name.toLowerCase().replace(' ', '')}.com`,
                    phone: `+9198${Math.floor(10000000 + Math.random() * 90000000)}`,
                    address: `${Math.floor(Math.random() * 999)} Business Park, Mumbai`,
                    city: 'Mumbai',
                    state: 'Maharashtra',
                    country: 'India',
                });
                companies.push(await this.companyRepo.save(company));
            }
            else {
                companies.push(existing);
            }
        }
        const firstNames = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan', 'Diya', 'Saanvi', 'Anya', 'Kiara', 'Pari', 'Ananya', 'Myra', 'Aadhya', 'Prisha', 'Riya'];
        const lastNames = ['Sharma', 'Verma', 'Gupta', 'Malhotra', 'Bhatia', 'Mehta', 'Joshi', 'Nair', 'Reddy', 'Singh', 'Patel', 'Shah', 'Kapoor', 'Khanna', 'Chopra', 'Das', 'Roy', 'Sen', 'Mishra', 'Tiwari'];
        const contacts = [];
        for (let i = 0; i < 30; i++) {
            const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
            const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
            const company = companies[Math.floor(Math.random() * companies.length)];
            const contact = this.contactRepo.create({
                firstName,
                lastName,
                email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
                phone: `+9198${Math.floor(10000000 + Math.random() * 90000000)}`,
                company,
                assignedUser: admin,
                position: ['CEO', 'CTO', 'Manager', 'Developer', 'Sales Head'][Math.floor(Math.random() * 5)],
            });
            contacts.push(await this.contactRepo.save(contact));
        }
        const leadSources = ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Conference', 'Email Campaign', 'Direct'];
        const leads = [];
        const now = new Date();
        const adminUsers = users.filter(u => u.role?.name === 'Admin');
        const salesAgents = users.filter(u => u.role?.name === 'Sales Agent' || u.role?.name === 'Sales');
        console.log(`Admins: ${adminUsers.length}, Sales Agents: ${salesAgents.length}`);
        const monthlyDistribution = [5, 8, 10, 12, 15, 18, 20, 22, 25, 28, 30, 35];
        let leadIndex = 0;
        for (let month = 0; month < 12; month++) {
            const leadsForMonth = monthlyDistribution[month];
            const monthOffset = 11 - month;
            const monthStart = new Date(now.getFullYear(), now.getMonth() - monthOffset, 1);
            const monthEnd = new Date(now.getFullYear(), now.getMonth() - monthOffset + 1, 0, 23, 59, 59);
            for (let i = 0; i < leadsForMonth; i++) {
                const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
                const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
                const company = companies[Math.floor(Math.random() * companies.length)];
                const conversionProbability = 0.1 + (month * 0.045);
                const randomStatus = Math.random();
                let status;
                if (randomStatus < conversionProbability) {
                    status = lead_entity_1.LeadStatus.CONVERTED;
                }
                else if (randomStatus < conversionProbability + 0.15) {
                    status = lead_entity_1.LeadStatus.LOST;
                }
                else if (randomStatus < conversionProbability + 0.35) {
                    status = lead_entity_1.LeadStatus.QUALIFIED;
                }
                else if (randomStatus < conversionProbability + 0.55) {
                    status = lead_entity_1.LeadStatus.CONTACTED;
                }
                else {
                    status = lead_entity_1.LeadStatus.NEW;
                }
                let assignedUser;
                if (month >= 6 && salesAgents.length > 0) {
                    const useSalesAgent = Math.random() < 0.6;
                    if (useSalesAgent) {
                        assignedUser = salesAgents[leadIndex % salesAgents.length];
                    }
                    else {
                        assignedUser = adminUsers[leadIndex % adminUsers.length];
                    }
                }
                else {
                    const useSalesAgent = salesAgents.length > 0 && Math.random() < 0.2;
                    if (useSalesAgent) {
                        assignedUser = salesAgents[leadIndex % salesAgents.length];
                    }
                    else {
                        assignedUser = adminUsers[leadIndex % adminUsers.length] || users[leadIndex % users.length];
                    }
                }
                const randomTime = monthStart.getTime() + Math.random() * (monthEnd.getTime() - monthStart.getTime());
                const createdAt = new Date(randomTime);
                const baseValue = 15000 + (month * 3000);
                const estimatedValue = Math.floor(Math.random() * baseValue) + 15000;
                const lead = this.leadRepo.create({
                    firstName,
                    lastName,
                    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}.lead${leadIndex}@example.com`,
                    phone: `+9199${Math.floor(10000000 + Math.random() * 90000000)}`,
                    company,
                    status,
                    source: leadSources[Math.floor(Math.random() * leadSources.length)],
                    estimatedValue,
                    assignedUser,
                    description: 'Interested in our premium plan services.',
                    createdAt,
                });
                leads.push(await this.leadRepo.save(lead));
                leadIndex++;
            }
        }
        console.log(`Created ${leads.length} leads distributed among ${users.length} users`);
        const pipeline = await this.pipelineRepo.findOne({ where: { isDefault: true }, relations: ['stages'] });
        if (pipeline && pipeline.stages.length > 0) {
            for (let i = 0; i < 25; i++) {
                const contact = contacts[Math.floor(Math.random() * contacts.length)];
                const stage = pipeline.stages[Math.floor(Math.random() * pipeline.stages.length)];
                const deal = this.dealRepo.create({
                    title: `Deal with ${contact.lastName}`,
                    value: Math.floor(Math.random() * 500000),
                    pipeline,
                    stage,
                    contact,
                    company: contact.company,
                    owner: admin,
                    probability: stage.probability,
                    expectedCloseDate: new Date(Date.now() + Math.random() * 10000000000),
                });
                await this.dealRepo.save(deal);
            }
        }
        const activityTypes = [activity_entity_1.ActivityType.CALL, activity_entity_1.ActivityType.MEETING, activity_entity_1.ActivityType.EMAIL];
        for (let i = 0; i < 50; i++) {
            const contact = contacts[Math.floor(Math.random() * contacts.length)];
            const type = activityTypes[Math.floor(Math.random() * activityTypes.length)];
            const activity = this.activityRepo.create({
                type,
                title: `${type} with ${contact.firstName}`,
                description: `Discussed potential partnership opportunities.`,
                scheduledAt: new Date(Date.now() - Math.random() * 10000000000),
                isCompleted: Math.random() > 0.5,
                assignedUser: admin,
                relatedEntityType: 'contact',
                relatedEntityId: contact.id,
            });
            await this.activityRepo.save(activity);
        }
        const notificationTypes = ['lead_assigned', 'deal_won', 'task_reminder'];
        const notificationTitles = {
            lead_assigned: 'New Lead Assigned',
            deal_won: 'Deal Won! 🎉',
            task_reminder: 'Task Deadline Approaching',
        };
        const notificationMessages = {
            lead_assigned: 'A new lead from Nexus Dynamics has been assigned to you.',
            deal_won: 'Congratulations! The deal with Apex Innovations has been closed.',
            task_reminder: 'The task "Follow up with Aarav Sharma" is due in 2 hours.',
        };
        for (let i = 0; i < 5; i++) {
            const type = notificationTypes[i % notificationTypes.length];
            await this.notificationRepo.save(this.notificationRepo.create({
                type,
                title: notificationTitles[type],
                message: notificationMessages[type],
                user: admin,
                isRead: i > 2,
                link: type === 'lead_assigned' ? '/leads' : type === 'deal_won' ? '/deals' : '/tasks',
                user_id: admin.id
            }));
        }
        console.log('Seeding completed successfully.');
        return { message: 'Seeding completed successfully', stats: { companies: companies.length, leads: leads.length, contacts: contacts.length, notifications: 5 } };
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(company_entity_1.Company)),
    __param(2, (0, typeorm_1.InjectRepository)(contact_entity_1.Contact)),
    __param(3, (0, typeorm_1.InjectRepository)(lead_entity_1.Lead)),
    __param(4, (0, typeorm_1.InjectRepository)(deal_entity_1.Deal)),
    __param(5, (0, typeorm_1.InjectRepository)(activity_entity_1.Activity)),
    __param(6, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __param(7, (0, typeorm_1.InjectRepository)(note_entity_1.Note)),
    __param(8, (0, typeorm_1.InjectRepository)(pipeline_entity_1.Pipeline)),
    __param(9, (0, typeorm_1.InjectRepository)(stage_entity_1.Stage)),
    __param(10, (0, typeorm_1.InjectRepository)(notification_entity_1.Notification)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SeedService);
//# sourceMappingURL=seed.service.js.map