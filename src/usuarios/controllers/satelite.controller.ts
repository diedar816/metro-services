import { Controller, Get, Query, UseGuards } from "@nestjs/common";
import { UsuariosService } from "../services/usuarios.service";
import {
  ApiTags,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiSecurity,
} from "@nestjs/swagger";
import { ApiKeyGuard } from "../../guards/api-key.guard";
import { UsuarioSateliteDto } from "../dto/usuario-satelite.dto";

@ApiTags("SATÉLITE - Usuarios")
@Controller("satelite/usuarios")
@UseGuards(ApiKeyGuard) // Protección con API Key
@ApiSecurity("API-KEY") // Indica en Swagger que requiere API Key
export class SateliteController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get("/searchFull")
  @ApiOperation({
    summary: "Buscar usuario en SATÉLITE por documento o nombre",
  })
  @ApiQuery({ name: "numDocumento", required: false })
  @ApiQuery({ name: "nombres", required: false })
  @ApiQuery({ name: "primerApellido", required: false })
  @ApiResponse({ status: 200, type: UsuarioSateliteDto })
  async searchFull(
    @Query("numDocumento") numDocumento?: string,
    @Query("nombres") nombres?: string,
    @Query("primerApellido") primerApellido?: string
  ) {
    return this.usuariosService.searchFull(
      numDocumento,
      nombres,
      primerApellido
    );
  }
}
