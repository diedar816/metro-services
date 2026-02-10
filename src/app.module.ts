import { Module, MiddlewareConsumer, NestModule } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { typeOrmConfig } from "./config/database.config";
import { UsuariosModule } from "./usuarios/usuarios.module";
import { SeccionalesModule } from "./seccionales/seccionales.module";
import { UsuariosController } from "./usuarios/controllers/usuario.controller";
import { SateliteController } from "./usuarios/controllers/satelite.controller";
import { ViaticosController } from "./usuarios/controllers/viaticos.controller";
import { ApiKeyMiddleware } from "./middlewares/api-key.middleware";
import { ConfigModule } from "@nestjs/config";
import { AusentismoController } from "./usuarios/controllers/ausentismo.controller";
import { LdapController } from "./usuarios/controllers/ldap.controller";
import { EmailsModule } from './emails/emails.module';
import { SmsModule } from './sms/sms.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot(typeOrmConfig),
    UsuariosModule,
    SeccionalesModule,
    EmailsModule,
    SmsModule,
  ],
  controllers: [
    UsuariosController,
    SateliteController,
    ViaticosController,
    AusentismoController,
    LdapController
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(ApiKeyMiddleware).forRoutes("*"); // Seguridad con API Keys en todas las rutas
  }
}
