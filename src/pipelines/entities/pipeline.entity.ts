import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
} from 'typeorm';
import { Stage } from './stage.entity';

@Entity('pipelines')
export class Pipeline {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ default: false })
    isDefault: boolean;

    @OneToMany(() => Stage, (stage) => stage.pipeline, {
        eager: true,
        cascade: true,
    })
    stages: Stage[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
