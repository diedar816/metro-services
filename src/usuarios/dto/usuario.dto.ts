import { ApiProperty } from '@nestjs/swagger';

export class UsuarioDto {
  @ApiProperty({ description: 'Número de documento del usuario' })
  numDocumento: string;

  @ApiProperty({ description: 'Nombre del usuario' })
  nombre: string;

  @ApiProperty({ description: 'Primer apellido del usuario' })
  primerApellido: string;

  @ApiProperty({ description: 'Segundo apellido del usuario', required: false })
  segundoApellido?: string;

  @ApiProperty({ description: 'Correo electrónico del usuario' })
  nomCorreo: string;

  // @ApiProperty({ description: 'Código de la ubicación seccional' })
  // codSecUbicacion: string;

  // @ApiProperty({ description: 'Código de la región', required: false })
  // codRegi?: string;

  // @ApiProperty({ description: 'Nombre de la región', required: false })
  // nomRegi?: string;
}
