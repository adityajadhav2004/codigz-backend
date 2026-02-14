import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Company } from '../companies/entities/company.entity';
import { Contact } from '../contacts/entities/contact.entity';
import { Lead, LeadStatus } from '../leads/entities/lead.entity';
import { Deal } from '../deals/entities/deal.entity';
import { Activity, ActivityType } from '../activities/entities/activity.entity';
import { Task, TaskPriority, TaskStatus } from '../tasks/entities/task.entity';
import { Note } from '../notes/entities/note.entity';
import { Pipeline } from '../pipelines/entities/pipeline.entity';
import { Stage } from '../pipelines/entities/stage.entity';
import { Notification } from '../notifications/entities/notification.entity';

@Injectable()
export class SeedService {
    constructor(
        @InjectRepository(User) private userRepo: Repository<User>,
        @InjectRepository(Company) private companyRepo: Repository<Company>,
        @InjectRepository(Contact) private contactRepo: Repository<Contact>,
        @InjectRepository(Lead) private leadRepo: Repository<Lead>,
        @InjectRepository(Deal) private dealRepo: Repository<Deal>,
        @InjectRepository(Activity) private activityRepo: Repository<Activity>,
        @InjectRepository(Task) private taskRepo: Repository<Task>,
        @InjectRepository(Note) private noteRepo: Repository<Note>,
        @InjectRepository(Pipeline) private pipelineRepo: Repository<Pipeline>,
        @InjectRepository(Stage) private stageRepo: Repository<Stage>,
        @InjectRepository(Notification) private notificationRepo: Repository<Notification>,
    ) { }

    async seed() {
        console.log('Seeding data...');

        // Get all users to distribute leads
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

        // Find admin user for companies/contacts creation
        const admin = users.find(u => u.role?.name === 'Admin') || users[0];

        // 1. Create Companies
        const industries = ['Technology', 'Finance', 'Healthcare', 'Retail', 'Education', 'Real Estate', 'Manufacturing', 'Consulting'];
        const companyNames = [
            'TechFlow Solutions', 'Nexus Dynamics', 'Apex Innovations', 'Zenith Corp', 'Quantum Systems',
            'Fusion Labs', 'Velocity Ventures', 'Echo Enterprises', 'Starlight Global', 'Vertex Industries',
            'Horizon Groups', 'Oasis Technologies', 'Pinnacle Systems', 'Vanguard Corp', 'Summit Solutions',
            'Beacon Industries', 'Sierra Logistics', 'Delta Dynamics', 'Omega Systems', 'Alpha Corp'
        ];

        const companies: Company[] = [];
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
            } else {
                companies.push(existing);
            }
        }

        // 2. Create Contacts
        const firstNames = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan', 'Diya', 'Saanvi', 'Anya', 'Kiara', 'Pari', 'Ananya', 'Myra', 'Aadhya', 'Prisha', 'Riya'];
        const lastNames = ['Sharma', 'Verma', 'Gupta', 'Malhotra', 'Bhatia', 'Mehta', 'Joshi', 'Nair', 'Reddy', 'Singh', 'Patel', 'Shah', 'Kapoor', 'Khanna', 'Chopra', 'Das', 'Roy', 'Sen', 'Mishra', 'Tiwari'];

        const contacts: Contact[] = [];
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

        // 3. Create Leads - distributed across 12 months and among all users
        const leadSources = ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Conference', 'Email Campaign', 'Direct'];
        const leads: Lead[] = [];
        const now = new Date();
        
        // Separate admins and sales agents
        const adminUsers = users.filter(u => u.role?.name === 'Admin');
        const salesAgents = users.filter(u => u.role?.name === 'Sales Agent' || u.role?.name === 'Sales');
        
        console.log(`Admins: ${adminUsers.length}, Sales Agents: ${salesAgents.length}`);
        
        // Generate 150 leads with realistic monthly distribution over past 12 months
        // Month 1 (oldest): 5 leads, Month 12 (current): 35 leads (gradual growth)
        const monthlyDistribution = [5, 8, 10, 12, 15, 18, 20, 22, 25, 28, 30, 35];
        
        let leadIndex = 0;
        for (let month = 0; month < 12; month++) {
            const leadsForMonth = monthlyDistribution[month];
            
            // Calculate month boundaries - going backwards from now
            // month 11 = current month, month 0 = 11 months ago
            const monthOffset = 11 - month;
            const monthStart = new Date(now.getFullYear(), now.getMonth() - monthOffset, 1);
            const monthEnd = new Date(now.getFullYear(), now.getMonth() - monthOffset + 1, 0, 23, 59, 59);
            
            for (let i = 0; i < leadsForMonth; i++) {
                const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
                const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
                const company = companies[Math.floor(Math.random() * companies.length)];
                
                // Gradually increase conversion rates over months (10% to 60%)
                const conversionProbability = 0.1 + (month * 0.045);
                const randomStatus = Math.random();
                let status: LeadStatus;
                if (randomStatus < conversionProbability) {
                    status = LeadStatus.CONVERTED;
                } else if (randomStatus < conversionProbability + 0.15) {
                    status = LeadStatus.LOST;
                } else if (randomStatus < conversionProbability + 0.35) {
                    status = LeadStatus.QUALIFIED;
                } else if (randomStatus < conversionProbability + 0.55) {
                    status = LeadStatus.CONTACTED;
                } else {
                    status = LeadStatus.NEW;
                }
                
                // Distribute leads: rotate through all users
                // Give more recent leads to sales agents to simulate assignment over time
                let assignedUser;
                if (month >= 6 && salesAgents.length > 0) {
                    // From month 6 onwards, give 60% to sales agents
                    const useSalesAgent = Math.random() < 0.6;
                    if (useSalesAgent) {
                        assignedUser = salesAgents[leadIndex % salesAgents.length];
                    } else {
                        assignedUser = adminUsers[leadIndex % adminUsers.length];
                    }
                } else {
                    // First 6 months, mostly admins
                    const useSalesAgent = salesAgents.length > 0 && Math.random() < 0.2;
                    if (useSalesAgent) {
                        assignedUser = salesAgents[leadIndex % salesAgents.length];
                    } else {
                        assignedUser = adminUsers[leadIndex % adminUsers.length] || users[leadIndex % users.length];
                    }
                }
                
                // Generate random date within this month
                const randomTime = monthStart.getTime() + Math.random() * (monthEnd.getTime() - monthStart.getTime());
                const createdAt = new Date(randomTime);
                
                // Values increase over time (business growth) - ₹15k to ₹50k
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

        // 4. Create Deals (if pipeline exists)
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

        // 5. Create Activities
        const activityTypes = [ActivityType.CALL, ActivityType.MEETING, ActivityType.EMAIL];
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

        // 6. Create Notifications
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
                title: notificationTitles[type as keyof typeof notificationTitles],
                message: notificationMessages[type as keyof typeof notificationMessages],
                user: admin,
                isRead: i > 2,
                link: type === 'lead_assigned' ? '/leads' : type === 'deal_won' ? '/deals' : '/tasks',
                user_id: admin.id
            }));
        }

        console.log('Seeding completed successfully.');
        return { message: 'Seeding completed successfully', stats: { companies: companies.length, leads: leads.length, contacts: contacts.length, notifications: 5 } };
    }
}
