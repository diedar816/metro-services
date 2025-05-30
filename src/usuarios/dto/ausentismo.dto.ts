import { ApiProperty } from "@nestjs/swagger";

export class AusentismoDto {
  @ApiProperty({ example: "123456789" })
  NRO_CEDULA: string;

  @ApiProperty({ example: "001" })
  NRO_NOVEDAD: string;

  @ApiProperty({ example: "2024-02-15" })
  FEC_NOVEDAD: string;

  @ApiProperty({ example: "2024-02-16" })
  FEC_REGISTRO: string;

  @ApiProperty({ example: "2024-03-01" })
  FEC_INICIAL: string;

  @ApiProperty({ example: "2024-03-10" })
  FEC_FINAL: string;

  @ApiProperty({ example: "Licencia Médica" })
  NOM_AUSENTISMO: string;

  @ApiProperty({ example: "005", description: "Código de la licencia" })
  COD_LICENCIA: string; 

  @ApiProperty({ example: "001", description: "Código del subgrupo" })
  COD_SUB_GRUPO: string;

  @ApiProperty({ example: "Subgrupo Ejemplo", description: "Nombre del subgrupo" })
  NOM_SUB_GRUPO: string;

  @ApiProperty({ example: "CORREO", description: "CORREO" })
  NOM_CORREO: string;
}
