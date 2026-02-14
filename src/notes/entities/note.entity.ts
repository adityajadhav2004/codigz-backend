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

@Entity('notes')
export class Note {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'text' })
    content: string;

    // Polymorphic: linked to lead/deal/contact
    @Column()
    entityType: string;

    @Column()
    entityId: string;

    @ManyToOne(() => User, { eager: true })
    @JoinColumn({ name: 'created_by_id' })
    createdBy: User;

    @Column({ nullable: true })
    created_by_id: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
