import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Company } from '../companies/entities/company.entity';
import { Contact } from '../contacts/entities/contact.entity';
import { Lead } from '../leads/entities/lead.entity';
import { Deal } from '../deals/entities/deal.entity';
import { Activity } from '../activities/entities/activity.entity';
import { Task } from '../tasks/entities/task.entity';
import { Note } from '../notes/entities/note.entity';
import { Pipeline } from '../pipelines/entities/pipeline.entity';
import { Stage } from '../pipelines/entities/stage.entity';
import { Notification } from '../notifications/entities/notification.entity';
export declare class SeedService {
    private userRepo;
    private companyRepo;
    private contactRepo;
    private leadRepo;
    private dealRepo;
    private activityRepo;
    private taskRepo;
    private noteRepo;
    private pipelineRepo;
    private stageRepo;
    private notificationRepo;
    constructor(userRepo: Repository<User>, companyRepo: Repository<Company>, contactRepo: Repository<Contact>, leadRepo: Repository<Lead>, dealRepo: Repository<Deal>, activityRepo: Repository<Activity>, taskRepo: Repository<Task>, noteRepo: Repository<Note>, pipelineRepo: Repository<Pipeline>, stageRepo: Repository<Stage>, notificationRepo: Repository<Notification>);
    seed(): Promise<{
        message: string;
        stats?: undefined;
    } | {
        message: string;
        stats: {
            companies: number;
            leads: number;
            contacts: number;
            notifications: number;
        };
    }>;
}
