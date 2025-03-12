import {
  Controller,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UsuariosService } from '../services/usuarios.service';
import {
  ApiTags,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiSecurity,
  ApiExtraModels,
} from '@nestjs/swagger';
import { ApiKeyGuard } from '../../guards/api-key.guard';
import { InfoUsuariosDto } from '../dto/info-usuarios.dto';

@ApiTags('LDAP - Usuarios')
@Controller('ldap/usuarios')
@UseGuards(ApiKeyGuard)
@ApiSecurity('API-KEY')
@ApiExtraModels(InfoUsuariosDto)
export class LdapController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get('/searchFull')
  @ApiOperation({
    summary: 'Buscar usuario en LDAP por documento o nombre',
    description: 'Busca un usuario por número de documento o por nombre y apellidos. Incluye información de regional.'
  })
  @ApiQuery({ 
    name: 'numDocumento', 
    required: false, 
    description: 'Número de documento del funcionario' 
  })
  @ApiQuery({ 
    name: 'nombres', 
    required: false, 
    description: 'Nombres del funcionario' 
  })
  @ApiQuery({ 
    name: 'primerApellido', 
    required: false, 
    description: 'Primer apellido del funcionario' 
  })
  @ApiQuery({ 
    name: 'segundoApellido', 
    required: false, 
    description: 'Segundo apellido del funcionario' 
  })
  @ApiResponse({ 
    status: 200, 
    type: InfoUsuariosDto,
    description: 'Información completa del funcionario incluyendo datos de regional'
  })
  @ApiResponse({ 
    status: 404, 
    description: 'No se encontró el funcionario con los criterios especificados' 
  })
  async searchFull(
    @Query('numDocumento') numDocumento?: string,
    @Query('nombres') nombres?: string,
    @Query('primerApellido') primerApellido?: string,
    @Query('segundoApellido') segundoApellido?: string,
  ): Promise<InfoUsuariosDto> {
    return this.usuariosService.searchFull(
      numDocumento,
      nombres,
      primerApellido,
      segundoApellido,
    );
  }
}