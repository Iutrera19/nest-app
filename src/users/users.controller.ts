import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';

type User = {
  id: number;
  name: string;
  email: string;
};

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('/')
  getAllUsers() {
    return this.usersService.getUsers();
  }
}
