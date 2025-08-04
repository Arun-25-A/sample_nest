import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaModule } from './../prisma/prisma.module';
import { UsersMockService } from './users.mock.service';
import { UsersRealService } from './users.real.service';
import { HttpModule } from '@nestjs/axios';


const useMock = process.env.MOCK_SERVICE_STATUS === 'true';
console.log(useMock)
const USER_SERVICE = 'USER_SERVICE'

@Module({
  controllers: [UsersController],
  providers: [
    UsersService,
    UsersMockService,
    UsersRealService,
    {
      provide: USER_SERVICE,
      useClass: useMock ? UsersMockService : UsersRealService,
    },
  ],
  imports: [PrismaModule, HttpModule],
})
export class UsersModule { }



