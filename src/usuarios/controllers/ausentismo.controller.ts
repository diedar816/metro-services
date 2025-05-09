/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-return */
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

@ApiTags("AUSENTISMO - Funcionarios")
@Controller("ausentismo")
@UseGuards(ApiKeyGuard)
@ApiSecurity("API-KEY")
export class AusentismoController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get("/searchAusentismo")
  @ApiOperation({
    summary: "Buscar ausentismo por documento y rango de fechas",
  })
  @ApiQuery({ name: "numDocumento", required: true })
  @ApiQuery({ name: "fechaInicio", required: true })
  @ApiQuery({ name: "fechaFinal", required: true })
  @ApiResponse({ status: 200, type: [AusentismoDto] })
  @ApiResponse({
    status: 404,
    description:
      "No existe ausentismo para el funcionario en el rango de fechas especificado",
  })
  async searchAusentismo(
    @Query("numDocumento") numDocumento: string,
    @Query("fechaInicio") fechaInicio: string,
    @Query("fechaFinal") fechaFinal: string
  ) {
    const ausentismo = await this.usuariosService.searchAusentismo(
      numDocumento,
      fechaInicio,
      fechaFinal,
    );

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (ausentismo.length === 0) {
      throw new NotFoundException(
        "No existe ausentismo del funcionario en el rango de fechas especificado",
      );
    }

    return ausentismo;
  }
}
