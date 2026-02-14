export declare class CreatePipelineDto {
    name: string;
    stages?: {
        name: string;
        order: number;
        probability: number;
    }[];
}
