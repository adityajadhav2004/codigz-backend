import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Pipeline } from './pipeline.entity';

@Entity('stages')
export class Stage {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ type: 'int' })
    order: number;

    @Column({ type: 'int', default: 0 })
    probability: number;

    @ManyToOne(() => Pipeline, (pipeline) => pipeline.stages, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'pipeline_id' })
    pipeline: Pipeline;

    @Column()
    pipeline_id: string;
}
