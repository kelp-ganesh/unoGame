import { Controller, Post, Body, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup-dto';
import { LoginDto } from './dto/login-dto';
import type { Request, Response } from 'express';
import { ACCESS_TOKEN_MAX_AGE } from '../../constants';
import { SIGNUP_RESPONSE_TYPE, SIGNIN_RESPONSE_TYPE } from '@repo/utils';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signup(@Body() signupDto: SignupDto): Promise<SIGNUP_RESPONSE_TYPE> {
    try {
      await this.authService.create(signupDto);
      return { status: true, desc: 'sucessfully created user' };
    } catch (error) {
      console.error('Error creating user:', error);
      return { status: false, desc: error.message };
    }
  }

  @Post('login')
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<SIGNIN_RESPONSE_TYPE> {
    try {
      const { access_token } = await this.authService.login(loginDto);
      response.cookie('authToken', access_token, {
        httpOnly: false,
        secure: true,
        sameSite: 'none',
        maxAge: ACCESS_TOKEN_MAX_AGE,
      });
      return { status: true, access_token, error: 'none' };
    } catch (error) {
      return { status: false, access_token: 'null', error: error.message };
    }
  }
}
