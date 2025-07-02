import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import * as dotenv from 'dotenv';

dotenv.config(); // Cargar variables de entorno Jeisson Yopasa

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];

    const validApiKeys = {
      SateliteController: process.env.API_KEY_SATELITE,
      ViaticosController: process.env.API_KEY_VIATICOS,
      UsuariosController: process.env.API_KEY_KACTUS,
      LdapController: process.env.API_KEY_LDAP,
      AusentismoController: process.env.API_KEY_AUSENTISMO,
      EmailsController: process.env.API_KEY_NUNTIUS,

    };

    const controllerName = context.getClass().name;

    if (!apiKey || apiKey !== validApiKeys[controllerName]) {
      throw new UnauthorizedException(`API Key inválida o no autorizada para ${controllerName}`);
    }

    return true;
  }
}
