import { IsEmail, IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EmailBaseDto {
  @ApiProperty({
    description: 'Correo electrónico del destinatario',
    example: 'destinatario@fiscalia.gov.co'
  })
  @IsEmail()
  @IsNotEmpty()
  emailto: string;

  @ApiProperty({
    description: 'Nombre del destinatario',
    example: 'Juan Pérez'
  })
  @IsString()
  @IsNotEmpty()
  nameto: string;

  @ApiProperty({
    description: 'Nombre de la plantilla a usar',
    example: 'solicitud',
    enum: ['solicitud', 'notificacion', 'inscripcion']
  })
  @IsString()
  @IsNotEmpty()
  templateName: string;
}

export class ElectoEmailDto extends EmailBaseDto {
  @ApiProperty({
    description: 'Proceso electoral',
    example: 'Elección de Representante Principal'
  })
  @IsString()
  @IsNotEmpty()
  procesoElectoral: string;

  @ApiProperty({
    description: 'Hora del registro',
    example: '10:30 a.m.'
  })
  @IsString()
  @IsNotEmpty()
  hora: string;

  @ApiProperty({
    description: 'Fecha del registro',
    example: '4 de julio de 2025'
  })
  @IsString()
  @IsNotEmpty()
  fecha: string;
}

export class InscripcionEmailDto extends EmailBaseDto {
  @ApiProperty({
    description: 'Título de la elección',
    example: 'Elección de Representante Principal'
  })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({
    description: 'Correo electrónico del suplente',
    example: 'suplente@fiscalia.gov.co'
  })
  @IsEmail()
  @IsOptional()
  emailSuplente?: string;

  @ApiProperty({
    description: 'Número de plancha',
    example: '001'
  })
  @IsString()
  @IsNotEmpty()
  plancha: string;
}
