import { Controller, Get, Post, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { SettingsService } from './settings.service';
import { CreateSettingDto } from './dto/create-setting.dto';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Settings')
@ApiBearerAuth()
@Controller('settings')
export class SettingsController {
    constructor(private readonly settingsService: SettingsService) { }

    @Get()
    @ApiOperation({ summary: 'Get all settings' })
    @ApiQuery({ name: 'group', required: false })
    findAll(@Query('group') group?: string) {
        return this.settingsService.findAll(group);
    }

    @Get(':key')
    @ApiOperation({ summary: 'Get setting by key' })
    findByKey(@Param('key') key: string) {
        return this.settingsService.findByKey(key);
    }

    @Post()
    @Roles('Admin')
    @ApiOperation({ summary: 'Create or update a setting' })
    upsert(@Body() dto: CreateSettingDto) {
        return this.settingsService.upsert(dto);
    }

    @Delete(':key')
    @Roles('Admin')
    @ApiOperation({ summary: 'Delete a setting' })
    remove(@Param('key') key: string) {
        return this.settingsService.remove(key);
    }
}
