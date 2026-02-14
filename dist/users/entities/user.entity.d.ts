import { Role } from '../../roles/entities/role.entity';
export declare class User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone: string;
    avatar: string;
    isActive: boolean;
    refreshToken: string;
    role: Role;
    role_id: string | null;
    createdAt: Date;
    updatedAt: Date;
}
