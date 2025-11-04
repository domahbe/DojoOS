import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../../auth/auth.service';

@Injectable()
export class SessionMiddleware implements NestMiddleware {
  constructor(private authService: AuthService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    try {
      const sessionToken =
        req.headers.authorization?.replace('Bearer ', '') ||
        req.cookies?.['next-auth.session-token'] ||
        req.cookies?.['__Secure-next-auth.session-token'];

      if (sessionToken) {
        const user = await this.authService.validateUser(sessionToken);
        if (user) {
          (req as any).user = user;
        }
      }
    } catch (error) {
      // Silent fail for optional auth - routes will handle auth requirements
    }
    next();
  }
}

