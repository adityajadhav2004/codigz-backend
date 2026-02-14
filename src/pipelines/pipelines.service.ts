import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pipeline } from './entities/pipeline.entity';
import { Stage } from './entities/stage.entity';
import { CreatePipelineDto } from './dto/create-pipeline.dto';
import { UpdatePipelineDto } from './dto/update-pipeline.dto';

@Injectable()
export class PipelinesService implements OnModuleInit {
    constructor(
        @InjectRepository(Pipeline)
        private pipelinesRepo: Repository<Pipeline>,
        @InjectRepository(Stage)
        private stagesRepo: Repository<Stage>,
    ) { }

    async onModuleInit() {
        await this.seedDefaultPipeline();
    }

    private async seedDefaultPipeline() {
        const exists = await this.pipelinesRepo.findOne({
            where: { isDefault: true },
        });
        if (exists) return;

        const pipeline = this.pipelinesRepo.create({
            name: 'Sales Pipeline',
            isDefault: true,
            stages: [
                { name: 'Lead', order: 1, probability: 10 },
                { name: 'Qualified', order: 2, probability: 25 },
                { name: 'Demo', order: 3, probability: 50 },
                { name: 'Proposal', order: 4, probability: 75 },
                { name: 'Negotiation', order: 5, probability: 90 },
                { name: 'Won', order: 6, probability: 100 },
                { name: 'Lost', order: 7, probability: 0 },
            ] as Stage[],
        });
        await this.pipelinesRepo.save(pipeline);
    }

    async findAll() {
        return this.pipelinesRepo.find({ relations: ['stages'] });
    }

    async findOne(id: string) {
        const pipeline = await this.pipelinesRepo.findOne({
            where: { id },
            relations: ['stages'],
        });
        if (!pipeline) throw new NotFoundException('Pipeline not found');
        return pipeline;
    }

    async create(dto: CreatePipelineDto) {
        const pipeline = this.pipelinesRepo.create({
            name: dto.name,
            stages: dto.stages?.map((s) =>
                this.stagesRepo.create(s),
            ),
        });
        return this.pipelinesRepo.save(pipeline);
    }

    async update(id: string, dto: UpdatePipelineDto) {
        const pipeline = await this.findOne(id);

        if (dto.name) pipeline.name = dto.name;

        if (dto.stages) {
            // Remove old stages and add new
            await this.stagesRepo.delete({ pipeline_id: id });
            pipeline.stages = dto.stages.map((s) =>
                this.stagesRepo.create({ ...s, pipeline_id: id }),
            );
        }

        return this.pipelinesRepo.save(pipeline);
    }

    async remove(id: string) {
        const pipeline = await this.findOne(id);
        return this.pipelinesRepo.remove(pipeline);
    }
}
