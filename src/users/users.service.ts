
import { Injectable, Inject, Get, UseInterceptors, ClassSerializerInterceptor } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/response-user.dto';
import { plainToInstance } from 'class-transformer';
import { IUserService } from './user.interface';
import * as fs from 'fs';
import * as path from 'path';
import { USER_SERVICE } from './userInject'

@UseInterceptors(ClassSerializerInterceptor)
@Injectable()

export class UsersService {

    constructor(
        @USER_SERVICE()
        private readonly userService: IUserService,
        private readonly httpService: HttpService
    ) { }
    private dbPath = path.join(__dirname, '../../db.json');
    findAll() {
        let users = [];
        const fileData = fs.readFileSync(this.dbPath, 'utf-8');
        users = JSON.parse(fileData || '[]');
        return plainToInstance(UserResponseDto, users, { excludeExtraneousValues: true });
    }

    getUsers() {
        return this.userService.getUsers();
    }

    insertUser(insertUserDto: any) {
        return this.userService.insertUser(insertUserDto);
    }

    createUser(userData: any) {
        let users = [];
        try {
            const fileData = fs.readFileSync(this.dbPath, 'utf-8');
            users = JSON.parse(fileData || '[]');
        } catch (err) {
            console.error('Error reading db.json:', err);
        }
        users.push(userData);
        try {
            fs.writeFileSync(this.dbPath, JSON.stringify(users, null, 2));
            console.log('User added successfully!', this.dbPath);
        } catch (err) {
            console.error('Error writing to db.json:', err);
        }
        return { message: 'User added', user: userData };
    }
}

