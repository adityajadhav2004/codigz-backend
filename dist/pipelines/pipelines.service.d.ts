import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Pipeline } from './entities/pipeline.entity';
import { Stage } from './entities/stage.entity';
import { CreatePipelineDto } from './dto/create-pipeline.dto';
import { UpdatePipelineDto } from './dto/update-pipeline.dto';
export declare class PipelinesService implements OnModuleInit {
    private pipelinesRepo;
    private stagesRepo;
    constructor(pipelinesRepo: Repository<Pipeline>, stagesRepo: Repository<Stage>);
    onModuleInit(): Promise<void>;
    private seedDefaultPipeline;
    findAll(): Promise<Pipeline[]>;
    findOne(id: string): Promise<Pipeline>;
    create(dto: CreatePipelineDto): Promise<Pipeline>;
    update(id: string, dto: UpdatePipelineDto): Promise<Pipeline>;
    remove(id: string): Promise<Pipeline>;
}
