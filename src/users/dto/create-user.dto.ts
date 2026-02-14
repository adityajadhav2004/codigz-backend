import {
    IsEmail,
    IsString,
    IsOptional,
    IsBoolean,
    MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({ example: 'John' })
    @IsString()
    firstName: string;

    @ApiProperty({ example: 'Doe' })
    @IsString()
    lastName: string;

    @ApiProperty({ example: 'john@codigz.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'Password@123', minLength: 6 })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiPropertyOptional({ example: '+919876543210' })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({ example: 'avatar-url' })
    @IsOptional()
    @IsString()
    avatar?: string;

    @ApiPropertyOptional({ default: true })
    @IsOptional()
    @IsBoolean()
    isActive?: boolean;

    @ApiPropertyOptional({ description: 'Role ID (UUID)', nullable: true })
    @IsOptional()
    @IsString()
    role_id?: string | null;
}
