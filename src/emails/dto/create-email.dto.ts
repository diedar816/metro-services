// src/emails/dto/create-email.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateEmailDto {
  @ApiProperty({ 
    description: 'Nombre de la plantilla a usar (sin .hbs)', 
    example: 'solicitud',
    enum: ['solicitud', 'notificacion'], // Plantillas disponibles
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
}