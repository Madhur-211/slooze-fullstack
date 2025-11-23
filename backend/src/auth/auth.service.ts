// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // Step 1: Validate credentials
  async validateUser(email: string, pass: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;

    const ok = await bcrypt.compare(pass, user.password);
    if (!ok) return null;

    // Remove password before returning user
    const { password, ...safe } = user;
    return safe;
  }

  // Step 2: Generate JWT token
  async login(user: any) {
    const payload = {
      sub: user.id,
      role: user.role,
      country: user.country,
      name: user.name,
      email: user.email,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: payload,
    };
  }
}
