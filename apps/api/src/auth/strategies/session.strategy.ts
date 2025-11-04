import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../auth.service';

@Injectable()
export class SessionStrategy {
  constructor(private authService: AuthService) {}

  async validate(request: any): Promise<any> {
    const sessionToken = request.headers.authorization?.replace('Bearer ', '') ||
                        request.cookies?.['next-auth.session-token'];

    if (!sessionToken) {
      throw new UnauthorizedException('No session token provided');
    }

    const user = await this.authService.validateUser(sessionToken);
    if (!user) {
      throw new UnauthorizedException('Invalid or expired session');
    }

    return user;
  }
}

