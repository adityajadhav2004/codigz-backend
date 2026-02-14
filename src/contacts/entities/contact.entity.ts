import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    ManyToMany,
    JoinColumn,
    JoinTable,
} from 'typeorm';
import { Company } from '../../companies/entities/company.entity';
import { User } from '../../users/entities/user.entity';
import { Tag } from '../../tags/entities/tag.entity';

@Entity('contacts')
export class Contact {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column({ nullable: true, unique: true })
    email: string;

    @Column({ nullable: true })
    phone: string;

    @Column({ nullable: true })
    position: string;

    @Column({ type: 'jsonb', nullable: true })
    customFields: Record<string, any>;

    @ManyToOne(() => Company, (company) => company.contacts, { nullable: true })
    @JoinColumn({ name: 'company_id' })
    company: Company;

    @Column({ nullable: true })
    company_id: string;

    @ManyToOne(() => User, { nullable: true })
    @JoinColumn({ name: 'assigned_user_id' })
    assignedUser: User;

    @Column({ nullable: true })
    assigned_user_id: string;

    @ManyToMany(() => Tag, { eager: true, cascade: true })
    @JoinTable({
        name: 'contact_tags',
        joinColumn: { name: 'contact_id' },
        inverseJoinColumn: { name: 'tag_id' },
    })
    tags: Tag[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
