import { UserResponseDto } from "./dto/response-user.dto";

export interface IUserService {
  getUsers(): Promise<any[]>;
  insertUser(userData: any): Promise<UserResponseDto>;
}
