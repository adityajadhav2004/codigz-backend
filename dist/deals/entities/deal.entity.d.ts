import { Contact } from '../../contacts/entities/contact.entity';
import { Company } from '../../companies/entities/company.entity';
import { Pipeline } from '../../pipelines/entities/pipeline.entity';
import { Stage } from '../../pipelines/entities/stage.entity';
import { User } from '../../users/entities/user.entity';
export declare class Deal {
    id: string;
    title: string;
    value: number;
    probability: number;
    expectedCloseDate: Date;
    description: string;
    stage: Stage;
    stage_id: string;
    pipeline: Pipeline;
    pipeline_id: string;
    contact: Contact;
    contact_id: string;
    company: Company;
    company_id: string;
    owner: User | null;
    owner_id: string;
    createdAt: Date;
    updatedAt: Date;
}
