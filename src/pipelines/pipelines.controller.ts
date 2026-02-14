import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Param,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PipelinesService } from './pipelines.service';
import { CreatePipelineDto } from './dto/create-pipeline.dto';
import { UpdatePipelineDto } from './dto/update-pipeline.dto';

@ApiTags('Pipelines')
@ApiBearerAuth()
@Controller('pipelines')
export class PipelinesController {
    constructor(private readonly pipelinesService: PipelinesService) { }

    @Get()
    @ApiOperation({ summary: 'Get all pipelines with stages' })
    findAll() {
        return this.pipelinesService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get pipeline by ID' })
    findOne(@Param('id') id: string) {
        return this.pipelinesService.findOne(id);
    }

    @Post()
    @ApiOperation({ summary: 'Create a new pipeline with stages' })
    create(@Body() dto: CreatePipelineDto) {
        return this.pipelinesService.create(dto);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a pipeline' })
    update(@Param('id') id: string, @Body() dto: UpdatePipelineDto) {
        return this.pipelinesService.update(id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a pipeline' })
    remove(@Param('id') id: string) {
        return this.pipelinesService.remove(id);
    }
}
