import {
  Controller,
  Get,
  Query,
  UseGuards,
  NotFoundException,
} from "@nestjs/common";
import { UsuariosService } from "../services/usuarios.service";
import {
  ApiTags,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiSecurity,
} from "@nestjs/swagger";
import { UsuarioDto } from "../dto/usuario.dto";
import { AusentismoDto } from "../dto/ausentismo.dto";
import { ApiKeyGuard } from "src/guards/api-key.guard";

@ApiTags("Kactus - Usuarios")
@Controller("usuarios")
@UseGuards(ApiKeyGuard) // Protección con API Key
@ApiSecurity("API-KEY") // Indica en Swagger que requiere API Key
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get("/searchByEmail")
  @ApiOperation({ summary: "Buscar usuario por correo electrónico" })
  @ApiQuery({ name: "email", required: true })
  @ApiResponse({ status: 200, type: UsuarioDto })
  async searchByEmail(@Query("email") email: string) {
    return this.usuariosService.searchByEmail(email);
  }

  @Get("/searchByDocument")
  @ApiOperation({ summary: "Buscar usuario por número de documento" })
  @ApiQuery({ name: "numDocumento", required: true })
  @ApiResponse({ status: 200, type: UsuarioDto })
  async searchByDocument(@Query("numDocumento") numDocumento: string) {
    return this.usuariosService.searchByDocument(numDocumento);
  }

  @Get("/searchByName")
  @ApiOperation({ summary: "Buscar usuario por nombre y apellido" })
  @ApiQuery({ name: "nombres", required: true })
  @ApiQuery({ name: "primerApellido", required: true })
  @ApiQuery({ name: "segundoApellido", required: false })
  @ApiResponse({ status: 200, type: UsuarioDto })
  async searchByName(
    @Query("nombres") nombres: string,
    @Query("primerApellido") primerApellido: string,
    @Query("segundoApellido") segundoApellido?: string
  ) {
    return this.usuariosService.searchByName(
      nombres,
      primerApellido,
      segundoApellido
    );
  }

  @Get("/searchFull")
  @ApiOperation({ summary: "Buscar usuario por documento o por nombre" })
  @ApiQuery({ name: "numDocumento", required: false })
  @ApiQuery({ name: "nombres", required: false })
  @ApiQuery({ name: "primerApellido", required: false })
  @ApiQuery({ name: "segundoApellido", required: false })
  @ApiResponse({ status: 200, type: UsuarioDto })
  async searchFull(
    @Query("numDocumento") numDocumento?: string,
    @Query("nombres") nombres?: string,
    @Query("primerApellido") primerApellido?: string,
    @Query("segundoApellido") segundoApellido?: string
  ) {
    return this.usuariosService.searchFull(
      numDocumento,
      nombres,
      primerApellido,
      segundoApellido
    );
  }

  @Get("/searchAusentismo")
  @ApiOperation({
    summary: "Buscar ausentismo por número de documento y rango de fechas",
  })
  @ApiQuery({ name: "numDocumento", required: true })
  @ApiQuery({
    name: "fechaInicio",
    required: true,
    description: "Fecha de inicio en formato DD-MM-YYYY",
  })
  @ApiQuery({
    name: "fechaFinal",
    required: true,
    description: "Fecha final en formato DD-MM-YYYY",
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
