import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { User } from '../users/entities/user.entity';
import { Company } from '../companies/entities/company.entity';
import { Contact } from '../contacts/entities/contact.entity';
import { Lead } from '../leads/entities/lead.entity';
import { Deal } from '../deals/entities/deal.entity';
import { Activity } from '../activities/entities/activity.entity';
import { Task } from '../tasks/entities/task.entity';
import { Note } from '../notes/entities/note.entity';
import { Tag } from '../tags/entities/tag.entity';
import { Pipeline } from '../pipelines/entities/pipeline.entity';
import { Stage } from '../pipelines/entities/stage.entity';
import { Notification } from '../notifications/entities/notification.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            User, Company, Contact, Lead, Deal, Activity, Task, Note, Tag, Pipeline, Stage, Notification
        ]),
    ],
    controllers: [SeedController],
    providers: [SeedService],
})
export class SeedModule { }
