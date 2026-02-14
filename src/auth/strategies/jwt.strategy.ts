import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        configService: ConfigService,
        private readonly usersService: UsersService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get('JWT_SECRET') || 'fallback-secret',
        });
    }

    async validate(payload: { sub: string; email: string }) {
        const user = await this.usersService.findByEmail(payload.email);
        if (!user) {
            throw new Error('User not found');
        }
        return { userId: user.id, email: user.email }; // Return userId for CurrentUser decorator
    }
}
