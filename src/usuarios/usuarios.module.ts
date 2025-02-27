import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosService } from './services/usuarios.service';
import { Usuario } from './entities/usuario.entity';
import { SateliteController } from './controllers/satelite.controller';
import { ViaticosController } from './controllers/viaticos.controller';
import { UsuariosController } from './controllers/usuario.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario])],
  providers: [UsuariosService],
  controllers: [UsuariosController, SateliteController, ViaticosController],
  exports: [UsuariosService],
})
export class UsuariosModule {}
