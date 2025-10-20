import { Controller, Post, Body, Headers } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { LoginModel } from '../models/login.model';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() loginData: LoginModel) {
    return await this.authService.login(loginData);
  }

  @Post('logout')
  async logout(@Headers('authorization') auth: string) {
    return await this.authService.logout(auth);
  }
}