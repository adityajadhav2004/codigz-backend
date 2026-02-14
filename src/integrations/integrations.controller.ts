import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Integrations')
@Controller('integrations')
export class IntegrationsController {
    @Public()
    @Get()
    @ApiOperation({ summary: 'Get integration status (placeholder)' })
    getStatus() {
        return {
            status: 'coming_soon',
            available: [
                { name: 'Email (SMTP)', status: 'planned' },
                { name: 'WhatsApp API', status: 'planned' },
                { name: 'ERP', status: 'future' },
            ],
        };
    }
}
