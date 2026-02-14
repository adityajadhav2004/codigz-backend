import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { RolesService } from '../roles/roles.service';

@Injectable()
export class UsersSeeder implements OnModuleInit {
    private readonly logger = new Logger(UsersSeeder.name);

    constructor(
        @InjectRepository(User)
        private usersRepo: Repository<User>,
        private rolesService: RolesService,
    ) { }

    async onModuleInit() {
        await this.seedDefaultUsers();
    }

    private async seedDefaultUsers() {
        // Wait a moment for roles to be seeded first
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const defaultUsers = [
            {
                firstName: 'Admin',
                lastName: 'User',
                email: 'admin@admin.com',
                password: '12345678',
                roleName: 'Admin',
            },
            {
                firstName: 'Sales',
                lastName: 'Agent',
                email: 'user@user.com',
                password: '12345678',
                roleName: 'Sales Agent',
            },
        ];

        for (const userData of defaultUsers) {
            const exists = await this.usersRepo.findOne({
                where: { email: userData.email },
            });

            const role = await this.rolesService.findByName(userData.roleName);
            if (!role) {
                this.logger.warn(`⚠️ Role ${userData.roleName} not found, skipping user ${userData.email}`);
                continue;
            }

            this.logger.log(`🔍 Found role: ${role.name} (ID: ${role.id}) for user ${userData.email}`);

            const hashedPassword = await bcrypt.hash(userData.password, 10);

            if (!exists) {
                const user = this.usersRepo.create({
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    email: userData.email,
                    password: hashedPassword,
                    isActive: true,
                    role_id: role.id,
                });
                await this.usersRepo.save(user);
                this.logger.log(`✅ Seeded user: ${userData.email} (${userData.roleName}) with role ID: ${role.id}`);
            } else {
                // Force update password and role to ensure correct assignment
                exists.password = hashedPassword;
                exists.role_id = role.id;
                await this.usersRepo.save(exists);
                this.logger.log(`🔄 Updated user: ${userData.email} with role: ${userData.roleName} (ID: ${role.id})`);
            }
        }
    }
}
