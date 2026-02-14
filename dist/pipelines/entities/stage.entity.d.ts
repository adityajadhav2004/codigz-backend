import { Pipeline } from './pipeline.entity';
export declare class Stage {
    id: string;
    name: string;
    order: number;
    probability: number;
    pipeline: Pipeline;
    pipeline_id: string;
}
