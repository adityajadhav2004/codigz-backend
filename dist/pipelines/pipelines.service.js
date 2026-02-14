"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PipelinesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const pipeline_entity_1 = require("./entities/pipeline.entity");
const stage_entity_1 = require("./entities/stage.entity");
let PipelinesService = class PipelinesService {
    pipelinesRepo;
    stagesRepo;
    constructor(pipelinesRepo, stagesRepo) {
        this.pipelinesRepo = pipelinesRepo;
        this.stagesRepo = stagesRepo;
    }
    async onModuleInit() {
        await this.seedDefaultPipeline();
    }
    async seedDefaultPipeline() {
        const exists = await this.pipelinesRepo.findOne({
            where: { isDefault: true },
        });
        if (exists)
            return;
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
            ],
        });
        await this.pipelinesRepo.save(pipeline);
    }
    async findAll() {
        return this.pipelinesRepo.find({ relations: ['stages'] });
    }
    async findOne(id) {
        const pipeline = await this.pipelinesRepo.findOne({
            where: { id },
            relations: ['stages'],
        });
        if (!pipeline)
            throw new common_1.NotFoundException('Pipeline not found');
        return pipeline;
    }
    async create(dto) {
        const pipeline = this.pipelinesRepo.create({
            name: dto.name,
            stages: dto.stages?.map((s) => this.stagesRepo.create(s)),
        });
        return this.pipelinesRepo.save(pipeline);
    }
    async update(id, dto) {
        const pipeline = await this.findOne(id);
        if (dto.name)
            pipeline.name = dto.name;
        if (dto.stages) {
            await this.stagesRepo.delete({ pipeline_id: id });
            pipeline.stages = dto.stages.map((s) => this.stagesRepo.create({ ...s, pipeline_id: id }));
        }
        return this.pipelinesRepo.save(pipeline);
    }
    async remove(id) {
        const pipeline = await this.findOne(id);
        return this.pipelinesRepo.remove(pipeline);
    }
};
exports.PipelinesService = PipelinesService;
exports.PipelinesService = PipelinesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(pipeline_entity_1.Pipeline)),
    __param(1, (0, typeorm_1.InjectRepository)(stage_entity_1.Stage)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], PipelinesService);
//# sourceMappingURL=pipelines.service.js.map