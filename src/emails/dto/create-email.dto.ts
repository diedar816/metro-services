// src/emails/dto/create-email.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateEmailDto {
  @ApiProperty({ 
    description: 'Nombre de la plantilla a usar (sin .hbs)', 
    example: 'solicitud',
    enum: ['solicitud', 'notificacion', 'respuesta', 'reiteracion', 'prorroga'], // Plantillas con diseño simple
  })
  @IsString()
  @IsNotEmpty()
  templateName: string; 

  @ApiProperty({ description: 'Correo del destinatario principal', example: 'destinatario@correo.com' })
  @IsEmail()
  @IsNotEmpty()
  emailto: string;

  @ApiProperty({ description: 'Nombre del destinatario principal', example: 'Juan Pérez' })
  @IsString()
  @IsNotEmpty()
  nameto: string;

  @ApiProperty({ description: 'Correo para enviar copia (opcional)', required: false, example: 'copias@correo.com' })
  @IsEmail()
  @IsOptional()
  ccemail?: string;

  @ApiProperty({ description: 'Nombre del destinatario en copia (opcional)', required: false, example: 'Carlos Copia' })
  @IsString()
  @IsOptional()
  nametoc?: string;

  // Campos para personalizar el remitente (alias de nombre)
  @ApiProperty({ 
    description: 'NOTA: Office365 no permite cambiar la dirección FROM. Este campo se usará como parte del nombre del remitente si es diferente a la cuenta de autenticación.', 
    required: false, 
    example: 'notificaciones@fiscalia.gov.co'
  })
  @IsEmail()
  @IsOptional()
  fromEmail?: string;

  @ApiProperty({ 
    description: 'Nombre personalizado que aparecerá como remitente', 
    required: false, 
    example: 'Sistema de Notificaciones - Fiscalía'
  })
  @IsString()
  @IsOptional()
  fromName?: string;

  // Campos específicos para la plantilla de solicitud
  @ApiProperty({ description: 'Entidad a la que se dirige el correo', required: false, example: 'Policía Nacional' }) 
  @IsString() 
  @IsOptional() 
  entidad?: string;
  
  @ApiProperty({ description: 'Descripción de la solicitud', required: false, example: 'Solicitud de antecedentes' }) 
  @IsString() 
  @IsOptional() 
  solicitud?: string;
  
  @ApiProperty({ description: 'Número consecutivo de la solicitud', required: false, example: 'REQ-2025-00123' }) 
  @IsString() 
  @IsOptional() 
  consecutivo?: string;
  
  @ApiProperty({ description: 'Delito asociado a la solicitud', required: false, example: 'Hurto calificado' }) 
  @IsString() 
  @IsOptional() 
  delito?: string;
  
  @ApiProperty({ description: 'Código hash MD5 para validar autenticidad', required: false, example: 'a1b2c3d4e5f6g7h8i9j0' }) 
  @IsString() 
  @IsOptional() 
  md5?: string;
  
  @ApiProperty({ description: 'Fecha de término o vencimiento', required: false, example: '2025-07-15' }) 
  @IsString() 
  @IsOptional() 
  ft?: string;
  
  @ApiProperty({ description: 'Tipo de solicitud', required: false, example: 'Consulta a BSBD' }) 
  @IsString() 
  @IsOptional() 
  tipoSolicitud?: string;

  // Campos adicionales para compatibilidad con sistema legacy PHP
  @ApiProperty({ description: 'Título personalizado del correo', required: false, example: 'Notificación Importante' })
  @IsString()
  @IsOptional()
  titulo?: string;

  @ApiProperty({ description: 'Mensaje o contenido principal', required: false, example: 'Contenido del mensaje' })
  @IsString()
  @IsOptional()
  mensaje?: string;

  @ApiProperty({ description: 'Fecha de la comunicación', required: false, example: '2025-01-07' })
  @IsString()
  @IsOptional()
  fecha?: string;

  @ApiProperty({ description: 'Número de expediente o radicado', required: false, example: 'EXP-2025-001' })
  @IsString()
  @IsOptional()
  expediente?: string;

  @ApiProperty({ description: 'Tipo de documento', required: false, example: 'Oficio' })
  @IsString()
  @IsOptional()
  tipoDocumento?: string;

  @ApiProperty({ description: 'Observaciones adicionales', required: false, example: 'Información complementaria' })
  @IsString()
  @IsOptional()
  observaciones?: string;

  // Campos para diferentes tipos de notificación
  @ApiProperty({ description: 'Tipo de respuesta esperada', required: false, example: 'Respuesta urgente' })
  @IsString()
  @IsOptional()
  tipoRespuesta?: string;

  @ApiProperty({ description: 'Plazo para respuesta', required: false, example: '15 días hábiles' })
  @IsString()
  @IsOptional()
  plazoRespuesta?: string;

  @ApiProperty({ description: 'URL de seguimiento o consulta', required: false, example: 'https://sistema.fiscalia.gov.co/consulta/123' })
  @IsString()
  @IsOptional()
  urlSeguimiento?: string;

  @ApiProperty({ description: 'Código de verificación', required: false, example: 'VER-2025-123' })
  @IsString()
  @IsOptional()
  codigoVerificacion?: string;

  // Campos específicos para la plantilla sendmailResponser
  @ApiProperty({ description: 'Número de seguimiento interno', required: false, example: 'INT-2025-001' })
  @IsString()
  @IsOptional()
  interno?: string;

  @ApiProperty({ description: 'Número consecutivo de respuesta', required: false, example: 'RESP-2025-001' })
  @IsString()
  @IsOptional()
  consecutivoRespuesta?: string;
}