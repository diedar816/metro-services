import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class ApiKeyMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const apiKey = req.headers['x-api-key'];
    const validApiKeys = {
      satelite: process.env.API_KEY_SATELITE,
      viaticos: process.env.API_KEY_VIATICOS,
      kactus: process.env.API_KEY_KACTUS,
      ldap: process.env.API_KEY_LDAP,
      ausentismo: process.env.API_KEY_AUSENTISMO,
      nuntius: process.env.API_KEY_NUNTIUS, // Agregado Nuntius
    };

    if (!apiKey || !Object.values(validApiKeys).includes(apiKey as string)) {
      throw new UnauthorizedException('API Key inválida');
    }

    next();
  }
}
