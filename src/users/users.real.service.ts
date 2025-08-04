
import { Injectable, Controller, Get, UseInterceptors, ClassSerializerInterceptor } from '@nestjs/common';
import { IUserService } from './user.interface';
import { firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';
import { plainToInstance } from 'class-transformer';
import { UserResponseDto } from './dto/response-user.dto';

@UseInterceptors(ClassSerializerInterceptor)
@Injectable()

export class UsersRealService implements IUserService {
    constructor(private readonly httpService: HttpService) { }
    async getUsers(): Promise<any[]> {
        return ['This is real service call']
    }

    async insertUser(userData: any): Promise<UserResponseDto> {
        const url = 'http://localhost:3001/create_user';

        try {
            const response = await firstValueFrom(
                this.httpService.post(url, userData),
            );
            return plainToInstance(UserResponseDto, response.data);
           // return response.data;
        } catch (error) {
            throw new Error(`error: ${error.message}`);
        }
    }

}
