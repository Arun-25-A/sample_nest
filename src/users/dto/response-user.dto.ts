
import { Expose, Transform } from 'class-transformer';

export class UserResponseDto {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  phoneNumber: string;

  @Expose()
  age: string;

  @Expose({name: 'food'})
  favourite_food: string;
}
