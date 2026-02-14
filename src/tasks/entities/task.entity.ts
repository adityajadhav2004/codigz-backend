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

export enum TaskPriority {
    LOW = 'Low',
    MEDIUM = 'Medium',
    HIGH = 'High',
    URGENT = 'Urgent',
}

export enum TaskStatus {
    TODO = 'Todo',
    IN_PROGRESS = 'InProgress',
    DONE = 'Done',
}

@Entity('tasks')
export class Task {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'date', nullable: true })
    dueDate: Date;

    @Column({ type: 'enum', enum: TaskPriority, default: TaskPriority.MEDIUM })
    priority: TaskPriority;

    @Column({ type: 'enum', enum: TaskStatus, default: TaskStatus.TODO })
    status: TaskStatus;

    // Polymorphic: linked to lead/deal/contact
    @Column({ nullable: true })
    relatedEntityType: string;

    @Column({ nullable: true })
    relatedEntityId: string;

    @ManyToOne(() => User, { nullable: true })
    @JoinColumn({ name: 'assigned_user_id' })
    assignedUser: User | null;

    @Column({ nullable: true })
    assigned_user_id: string;

    @ManyToOne(() => User, { nullable: true })
    @JoinColumn({ name: 'created_by_id' })
    createdBy: User;

    @Column({ nullable: true })
    created_by_id: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
