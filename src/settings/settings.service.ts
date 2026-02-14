import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Setting } from './entities/setting.entity';
import { CreateSettingDto } from './dto/create-setting.dto';

@Injectable()
export class SettingsService {
    constructor(
        @InjectRepository(Setting)
        private settingsRepo: Repository<Setting>,
    ) { }

    async findAll(group?: string) {
        const where: any = {};
        if (group) where.group = group;
        return this.settingsRepo.find({ where, order: { key: 'ASC' } });
    }

    async findByKey(key: string) {
        return this.settingsRepo.findOne({ where: { key } });
    }

    async upsert(dto: CreateSettingDto) {
        const existing = await this.findByKey(dto.key);
        if (existing) {
            existing.value = dto.value;
            if (dto.description) existing.description = dto.description;
            if (dto.group) existing.group = dto.group;
            return this.settingsRepo.save(existing);
        }
        const setting = this.settingsRepo.create(dto);
        return this.settingsRepo.save(setting);
    }

    async remove(key: string) {
        const setting = await this.findByKey(key);
        if (!setting) throw new NotFoundException('Setting not found');
        return this.settingsRepo.remove(setting);
    }
}
