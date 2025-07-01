import { ApiProperty } from '@nestjs/swagger';

export class CreateEmailDto {
  @ApiProperty({ example: 'destinatario@correo.com', description: 'Correo del destinatario principal' })
  emailto: string;

  @ApiProperty({ example: 'Juan Pérez', description: 'Nombre del destinatario principal' })
  nameto: string;

  @ApiProperty({ example: 'Policía Nacional', description: 'Entidad a la que se dirige el correo' })
  entidad: string;

  @ApiProperty({ example: 'Solicitud de antecedentes', description: 'Descripción de la solicitud' })
  solicitud: string;

  @ApiProperty({ example: 'REQ-2025-00123', description: 'Número consecutivo de la solicitud' })
  consecutivo: string;

  @ApiProperty({ example: 'Hurto calificado', description: 'Delito asociado a la solicitud' })
  delito: string;

  @ApiProperty({ example: 'a1b2c3d4e5f6g7h8i9j0', description: 'Código hash MD5 para validar autenticidad' })
  md5: string;

  @ApiProperty({ example: 'copias@correo.com', description: 'Correo en copia (CC)', required: false })
  ccemail?: string;

  @ApiProperty({ example: 'Carlos Copia', description: 'Nombre del destinatario en copia', required: false })
  nametoc?: string;

  @ApiProperty({ example: '2025-07-15', description: 'Fecha de término o vencimiento', required: false })
  ft?: string;

  @ApiProperty({ example: 'Consulta a BSBD', description: 'Tipo de solicitud', required: false })
  tipoSolicitud?: string;
}
