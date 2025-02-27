import { ApiProperty } from '@nestjs/swagger';

export class UsuarioViaticosDto {
  @ApiProperty({ example: '123456789' })
  numDocumento: string;

  @ApiProperty({ example: 'cargo' })
  cargo: string;

  @ApiProperty({ example: 'TiCS' })
  dependencia: string;
}
