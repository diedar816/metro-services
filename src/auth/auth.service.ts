import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async validateUser(username: string, password: string): Promise<any> {
    const users = [
      { username: 'admin', password: await bcrypt.hash('admin123', 10), role: 'admin' },
      { username: 'satelite', password: await bcrypt.hash('satelite123', 10), role: 'satelite' },
      { username: 'viaticos', password: await bcrypt.hash('viaticos123', 10), role: 'viaticos' },
    ];

    const user = users.find((u) => u.username === username);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    return { username: user.username, role: user.role };
  }

  async login(user: any) {
    const payload = { username: user.username, role: user.role };
    return { access_token: this.jwtService.sign(payload) };
  }
}
