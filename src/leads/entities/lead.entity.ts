import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Company } from '../../companies/entities/company.entity';
import { User } from '../../users/entities/user.entity';

export enum LeadStatus {
    NEW = 'New',
    CONTACTED = 'Contacted',
    QUALIFIED = 'Qualified',
    CONVERTED = 'Converted',
    LOST = 'Lost',
}

@Entity('leads')
export class Lead {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column({ nullable: true })
    email: string;

    @Column({ nullable: true })
    phone: string;

    @Column({ type: 'enum', enum: LeadStatus, default: LeadStatus.NEW })
    status: LeadStatus;

    @Column({ nullable: true })
    source: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
    estimatedValue: number;

    @ManyToOne(() => Company, { nullable: true })
    @JoinColumn({ name: 'company_id' })
    company: Company;

    @Column({ nullable: true })
    company_id: string;

    @ManyToOne(() => User, { nullable: true })
    @JoinColumn({ name: 'assigned_user_id' })
    assignedUser: User | null;

    @Column({ nullable: true })
    assigned_user_id: string;

    @Column({ nullable: true })
    convertedContactId: string;

    @Column({ nullable: true })
    convertedDealId: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
