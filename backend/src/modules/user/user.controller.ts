import {
  Body,
  Controller,
  Post,
} from '@nestjs/common';

import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
  ) {}

  @Post('register')
  async register(
    @Body()
    body: {
      name: string;
      email: string;
      mobile: string;
      currentAddress: string;
      permanentAddress: string;
    },
  ) {
    return this.userService.createOrFindUser(
      body,
    );
  }
}