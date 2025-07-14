import {
  Controller,
  Get,
  NotFoundException,
  Query,
  UseGuards,
} from "@nestjs/common";
import { UsuariosService } from "../services/usuarios.service";
import {
  ApiTags,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiSecurity,
} from "@nestjs/swagger";
import { ApiKeyGuard } from "../../guards/api-key.guard";
import { AusentismoDto } from "../dto/ausentismo.dto";
import { InfoUsuariosDto } from "../dto/info-usuarios.dto";  // Update import

@ApiTags("VIÁTICOS - Usuarios")
@Controller("viaticos/usuarios")
@UseGuards(ApiKeyGuard)
@ApiSecurity("API-KEY")
export class ViaticosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get('/searchFull')
  @ApiOperation({
    summary: 'Buscar usuario en VIÁTICOS por documento o nombre',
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
    return this.usuariosService.searchFull(
      numDocumento,
      nombres,
      primerApellido,
      segundoApellido
    );
  }

  @Get('/searchByEmail')
  @ApiOperation({
    summary: 'Buscar usuario en VIÁTICOS por correo electrónico',
    description: 'Busca un usuario por su correo electrónico.'
  })
  @ApiQuery({ 
    name: 'email', 
    required: true, 
    description: 'Correo electrónico del funcionario' 
  })
  @ApiResponse({ 
    status: 200, 
    type: InfoUsuariosDto,
    description: 'Información básica del funcionario'
  })
  @ApiResponse({ 
    status: 404, 
    description: 'No se encontró el funcionario con ese correo electrónico' 
  })
  async searchByEmail(
    @Query('email') email: string
  ): Promise<Partial<InfoUsuariosDto>> {
    return this.usuariosService.searchByEmail(email);
  }

  @Get("/searchAusentismo")
  @ApiOperation({
    summary: "Buscar ausentismo por número de documento y rango de fechas",
  })
  @ApiQuery({ name: "numDocumento", required: true })
  @ApiQuery({
    name: "fechaInicio",
    required: true,
    description: "Fecha de inicio en formato DD/MM/YYYY",
  })
  @ApiQuery({
    name: "fechaFinal",
    required: true,
    description: "Fecha final en formato DD/MM/YYYY",
  })
  @ApiResponse({ status: 200, type: [AusentismoDto] })
  @ApiResponse({
    status: 404,
    description:
      "No existe ausentismo para el funcionario en el rango de fechas",
  })
  async searchAusentismo(
    @Query("numDocumento") numDocumento: string,
    @Query("fechaInicio") fechaInicio: string,
    @Query("fechaFinal") fechaFinal: string
  ) {
    const ausentismo = await this.usuariosService.searchAusentismo(
      numDocumento,
      fechaInicio,
      fechaFinal
    );

    if (ausentismo.length === 0) {
      throw new NotFoundException(
        "No existe ausentismo del funcionario en el rango de fechas"
      );
    }

    return ausentismo;
  }
}
