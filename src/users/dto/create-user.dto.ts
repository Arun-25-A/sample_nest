
import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  IsNumber
} from 'class-validator';

export class CreateUserDto {

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  id: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @ApiProperty()
  name: string;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  @MaxLength(18)
  @ApiProperty({ required: false })
  phoneNumber?: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  age: number;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false, default: false })
  city?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false, default: false })
  food?: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  role: number;

}
