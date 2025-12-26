import { Injectable } from '@nestjs/common';

type User = {
  id: number;
  name: string;
  email: string;
};

@Injectable()
export class UsersService {

  getUsers() {
    return []
  }
}
