import { Controller, Get, NotFoundException, Query, UseGuards } from "@nestjs/common";
import { UsuariosService } from "../services/usuarios.service";
import {
  ApiTags,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiSecurity,
} from "@nestjs/swagger";
import { ApiKeyGuard } from "../../guards/api-key.guard";
import { InfoUsuariosDto } from "../dto/info-usuarios.dto";  // Update import

@ApiTags("SATÉLITE - Usuarios")
@Controller("satelite/usuarios")
@UseGuards(ApiKeyGuard)
@ApiSecurity("API-KEY")
export class SateliteController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get('/searchFull')
  @ApiOperation({
    summary: 'Buscar usuario en SATÉLITE por documento o nombre',
    description: 'Busca un usuario por número de documento o por nombre y apellidos.'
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
    description: 'Información básica del funcionario'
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
  ): Promise<Partial<InfoUsuariosDto>> {
    const result = await this.usuariosService.searchFull(
      numDocumento,
      nombres,
      primerApellido,
      segundoApellido,
    );

    if (!result) {
      throw new NotFoundException('No se encontró el funcionario');
    }

    return {
      NUM_DOCUMENTO: result.NUM_DOCUMENTO ,
      NOM_NOMBRES: result.NOM_NOMBRES ,
      NOM_PRI_APELLIDO: result.NOM_PRI_APELLIDO,
      COD_CARGO: result.COD_CARGO,
      
      COD_DEP_UBICACION: result.COD_DEP_UBICACION, 
      NOM_DEP_UBICACION: result.NOM_DEP_UBICACION,

      COD_SEC_UBICACION: result.COD_SEC_UBICACION,
      NOM_SEC_UBICACION: result.NOM_SEC_UBICACION,

      COD_REGI: result.COD_REGI,
      NOM_REGI: result.NOM_REGI,

      NOM_EST_PLANTA: result.NOM_EST_PLANTA
      
      
    };
  }
}
