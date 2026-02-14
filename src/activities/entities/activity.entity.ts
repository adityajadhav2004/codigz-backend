import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum ActivityType {
    CALL = 'Call',
    MEETING = 'Meeting',
    EMAIL = 'Email',
    FOLLOW_UP = 'Follow-up',
}

@Entity('activities')
export class Activity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'enum', enum: ActivityType })
    type: ActivityType;

    @Column()
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'timestamp' })
    scheduledAt: Date;

    @Column({ default: false })
    isCompleted: boolean;

    // Polymorphic relation: can link to deal, contact, or lead
    @Column({ nullable: true })
    relatedEntityType: string;

    @Column({ nullable: true })
    relatedEntityId: string;

    @ManyToOne(() => User, { nullable: true })
    @JoinColumn({ name: 'assigned_user_id' })
    assignedUser: User | null;

    @Column({ nullable: true })
    assigned_user_id: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
