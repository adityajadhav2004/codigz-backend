import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pipeline } from './entities/pipeline.entity';
import { Stage } from './entities/stage.entity';
import { PipelinesService } from './pipelines.service';
import { PipelinesController } from './pipelines.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Pipeline, Stage])],
    controllers: [PipelinesController],
    providers: [PipelinesService],
    exports: [PipelinesService],
})
export class PipelinesModule { }
