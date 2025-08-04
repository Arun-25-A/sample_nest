import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { UserEntity } from './entities/user.entity';

@Controller('users')
@ApiTags('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Get()
  @ApiOkResponse({ type: UserEntity, isArray: true })
  findAll() {
    return this.usersService.findAll();
  }

  @Post()
  @ApiCreatedResponse({ type: UserEntity })
  create(@Body() createArticleDto: CreateUserDto) {
    return this.usersService.createUser(createArticleDto);
  }

  @Get('strategy')
  async getUsers() {
    return this.usersService.getUsers();
  }

  @Post('insert_user')
  @ApiCreatedResponse({ type: UserEntity })
  insertUser(@Body() insertUserDto: CreateUserDto) {
    return this.usersService.insertUser(insertUserDto)
  }


}
