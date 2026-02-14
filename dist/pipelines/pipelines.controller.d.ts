import { PipelinesService } from './pipelines.service';
import { CreatePipelineDto } from './dto/create-pipeline.dto';
import { UpdatePipelineDto } from './dto/update-pipeline.dto';
export declare class PipelinesController {
    private readonly pipelinesService;
    constructor(pipelinesService: PipelinesService);
    findAll(): Promise<import("./entities/pipeline.entity").Pipeline[]>;
    findOne(id: string): Promise<import("./entities/pipeline.entity").Pipeline>;
    create(dto: CreatePipelineDto): Promise<import("./entities/pipeline.entity").Pipeline>;
    update(id: string, dto: UpdatePipelineDto): Promise<import("./entities/pipeline.entity").Pipeline>;
    remove(id: string): Promise<import("./entities/pipeline.entity").Pipeline>;
}
