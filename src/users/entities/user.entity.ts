
import { ApiProperty } from '@nestjs/swagger';

export class UserEntity  {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty({ required: false, nullable: true })
  phoneNumber: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  city: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

//  @ApiProperty()
//   food: string;
}