import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsuariosService } from "./services/usuarios.service";
import { Usuario } from "./entities/usuario.entity";
import { SateliteController } from "./controllers/satelite.controller";
import { ViaticosController } from "./controllers/viaticos.controller";
import { UsuariosController } from "./controllers/usuario.controller";

import { Ausentismo } from "./entities/ausentismo.entity";
import { AusentismoController } from "./controllers/ausentismo.controller";
import { APP_INTERCEPTOR } from '@nestjs/core';
import { MonitorInterceptor } from '../common/interceptors/monitor.interceptor';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, Ausentismo])],
  providers: [
    UsuariosService,
    {
      provide: APP_INTERCEPTOR,
      useClass: MonitorInterceptor,
    },
  ],
  controllers: [
    UsuariosController,
    SateliteController,
    ViaticosController,
    AusentismoController,
  ],
  exports: [UsuariosService],
})
export class UsuariosModule {}
