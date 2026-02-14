import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Deal } from './entities/deal.entity';
import { DealsService } from './deals.service';
import { DealsController } from './deals.controller';
import { PipelinesModule } from '../pipelines/pipelines.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Deal]),
        PipelinesModule,
    ],
    controllers: [DealsController],
    providers: [DealsService],
    exports: [DealsService],
})
export class DealsModule { }
