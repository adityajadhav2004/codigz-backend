import { SeedService } from './seed.service';
export declare class SeedController {
    private readonly seedService;
    constructor(seedService: SeedService);
    seed(): Promise<{
        message: string;
        stats?: undefined;
    } | {
        message: string;
        stats: {
            companies: number;
            leads: number;
            contacts: number;
            notifications: number;
        };
    }>;
}
