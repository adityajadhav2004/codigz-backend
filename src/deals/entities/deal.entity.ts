import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Contact } from '../../contacts/entities/contact.entity';
import { Company } from '../../companies/entities/company.entity';
import { Pipeline } from '../../pipelines/entities/pipeline.entity';
import { Stage } from '../../pipelines/entities/stage.entity';
import { User } from '../../users/entities/user.entity';

@Entity('deals')
export class Deal {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
    value: number;

    @Column({ type: 'int', default: 0 })
    probability: number;

    @Column({ type: 'date', nullable: true })
    expectedCloseDate: Date;

    @Column({ type: 'text', nullable: true })
    description: string;

    @ManyToOne(() => Stage, { eager: true, nullable: true })
    @JoinColumn({ name: 'stage_id' })
    stage: Stage;

    @Column({ nullable: true })
    stage_id: string;

    @ManyToOne(() => Pipeline, { nullable: true })
    @JoinColumn({ name: 'pipeline_id' })
    pipeline: Pipeline;

    @Column({ nullable: true })
    pipeline_id: string;

    @ManyToOne(() => Contact, { nullable: true })
    @JoinColumn({ name: 'contact_id' })
    contact: Contact;

    @Column({ nullable: true })
    contact_id: string;

    @ManyToOne(() => Company, { nullable: true })
    @JoinColumn({ name: 'company_id' })
    company: Company;

    @Column({ nullable: true })
    company_id: string;

    @ManyToOne(() => User, { nullable: true })
    @JoinColumn({ name: 'owner_id' })
    owner: User | null;

    @Column({ nullable: true })
    owner_id: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
