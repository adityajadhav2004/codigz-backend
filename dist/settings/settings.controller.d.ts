import { SettingsService } from './settings.service';
import { CreateSettingDto } from './dto/create-setting.dto';
export declare class SettingsController {
    private readonly settingsService;
    constructor(settingsService: SettingsService);
    findAll(group?: string): Promise<import("./entities/setting.entity").Setting[]>;
    findByKey(key: string): Promise<import("./entities/setting.entity").Setting | null>;
    upsert(dto: CreateSettingDto): Promise<import("./entities/setting.entity").Setting>;
    remove(key: string): Promise<import("./entities/setting.entity").Setting>;
}
