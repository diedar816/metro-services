import { ApiProperty } from '@nestjs/swagger';

export class UsuarioSateliteDto {
  @ApiProperty({ example: '123456789' })
  numDocumento: string;

  @ApiProperty({ example: 'Carlos' })
  nombres: string;

  @ApiProperty({ example: 'Pérez' })
  primerApellido: string;
}
