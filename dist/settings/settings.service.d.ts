import { Repository } from 'typeorm';
import { Setting } from './entities/setting.entity';
import { CreateSettingDto } from './dto/create-setting.dto';
export declare class SettingsService {
    private settingsRepo;
    constructor(settingsRepo: Repository<Setting>);
    findAll(group?: string): Promise<Setting[]>;
    findByKey(key: string): Promise<Setting | null>;
    upsert(dto: CreateSettingDto): Promise<Setting>;
    remove(key: string): Promise<Setting>;
}
