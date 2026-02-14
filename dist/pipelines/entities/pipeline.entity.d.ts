import { Stage } from './stage.entity';
export declare class Pipeline {
    id: string;
    name: string;
    isDefault: boolean;
    stages: Stage[];
    createdAt: Date;
    updatedAt: Date;
}
