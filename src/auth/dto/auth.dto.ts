import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
    @ApiProperty({ example: 'admin@codigz.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'Password@123' })
    @IsString()
    @MinLength(6)
    password: string;
}

export class RegisterDto {
    @ApiProperty({ example: 'Admin' })
    @IsString()
    firstName: string;

    @ApiProperty({ example: 'User' })
    @IsString()
    lastName: string;

    @ApiProperty({ example: 'admin@codigz.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'Password@123' })
    @IsString()
    @MinLength(6)
    password: string;
}

export class RefreshTokenDto {
    @ApiProperty()
    @IsString()
    refreshToken: string;
}
