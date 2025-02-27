import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { UsuariosService } from '../services/usuarios.service';
import { ApiTags, ApiOperation, ApiQuery, ApiResponse, ApiSecurity } from '@nestjs/swagger';
import { ApiKeyGuard } from '../../guards/api-key.guard';
import { UsuarioViaticosDto } from '../dto/usuario-viaticos.dto';

@ApiTags('VIÁTICOS - Usuarios')
@Controller('viaticos/usuarios')
@UseGuards(ApiKeyGuard) 
@ApiSecurity('API-KEY')
export class ViaticosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get('/searchFull')
  @ApiOperation({ summary: 'Buscar usuario en VIÁTICOS por documento o nombre' })
  @ApiQuery({ name: 'numDocumento', required: false })
  @ApiQuery({ name: 'nombres', required: false })
  @ApiQuery({ name: 'primerApellido', required: false })
  @ApiResponse({ status: 200, type: UsuarioViaticosDto })
  async searchFull(@Query('numDocumento') numDocumento?: string, @Query('nombres') nombres?: string, @Query('primerApellido') primerApellido?: string) {
    return this.usuariosService.searchFull(numDocumento, nombres, primerApellido);
  }
}
