import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsArray,
  ArrayNotEmpty,
  IsOptional,
  IsNumber,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

/**
 * DTO para enviar un mensaje SMS.
 * Incluye validaciones para asegurar que los datos sean correctos.
 */
export class SendSmsDto {
  /**
   * Remitente del mensaje (puede ser un identificador o nombre corto).
   * - Debe ser una cadena de texto.
   */
  @ApiProperty({ example: 'SUSI SMS' })
  @IsString({ message: 'El remitente debe ser una cadena de texto' })
  from: string;

  /**
   * Lista de números de teléfono destino.
   * - Debe ser un arreglo de cadenas.
   * - No puede estar vacío.
   */
  @ApiProperty({ type: [String], example: ['573112387075'] })
  @IsArray({ message: 'El campo "to" debe ser un arreglo de números de teléfono' })
  @ArrayNotEmpty({ message: 'Debe incluir al menos un número de teléfono' })
  to: string[];

  /**
   * Contenido del mensaje SMS.
   * - Debe ser una cadena de texto.
   */
  @ApiProperty({ example: 'Mensaje' })
  @IsString({ message: 'El contenido del mensaje debe ser una cadena de texto' })
  text: string;

  /**
   * Opcional: tipo de transliteración (ej. SPANISH, GREEK, etc.).
   * - Debe ser una cadena si se incluye.
   */
  @ApiProperty({ example: 'SPANISH', required: false })
  @IsOptional()
  @IsString({ message: 'La transliteración debe ser una cadena de texto' })
  transliteration?: string;
}

/**
 * DTO que representa el estado de un mensaje SMS.
 */
export class MessageStatusDto {
  /**
   * ID del grupo de estado (ej. 1 = pendiente).
   * - Debe ser un número.
   */
  @ApiProperty({ example: 1 })
  @IsNumber({}, { message: 'El groupId debe ser un número' })
  groupId: number;

  /**
   * Nombre del grupo de estado (ej. PENDING).
   * - Debe ser una cadena de texto.
   */
  @ApiProperty({ example: 'PENDING' })
  @IsString({ message: 'El groupName debe ser una cadena de texto' })
  groupName: string;

  /**
   * ID específico del estado del mensaje.
   * - Debe ser un número.
   */
  @ApiProperty({ example: 7 })
  @IsNumber({}, { message: 'El id debe ser un número' })
  id: number;

  /**
   * Nombre del estado (ej. PENDING_ENROUTE).
   * - Debe ser una cadena de texto.
   */
  @ApiProperty({ example: 'PENDING_ENROUTE' })
  @IsString({ message: 'El name debe ser una cadena de texto' })
  name: string;

  /**
   * Descripción del estado del mensaje.
   * - Debe ser una cadena de texto.
   */
  @ApiProperty({ example: 'Message sent to next instance' })
  @IsString({ message: 'La descripción debe ser una cadena de texto' })
  description: string;
}

/**
 * DTO que representa un mensaje enviado y su estado.
 */
export class MessageDto {
  /**
   * Número de teléfono destino.
   * - Debe ser una cadena de texto.
   */
  @ApiProperty({ example: '573112387075' })
  @IsString({ message: 'El número de destino debe ser una cadena de texto' })
  to: string;

  /**
   * Estado del mensaje (objeto MessageStatusDto).
   */
  @ApiProperty({ type: MessageStatusDto })
  @ValidateNested()
  @Type(() => MessageStatusDto)
  status: MessageStatusDto;

  /**
   * Identificador único del mensaje.
   * - Debe ser una cadena de texto.
   */
  @ApiProperty({ example: '4568437704904331052900' })
  @IsString({ message: 'El ID del mensaje debe ser una cadena de texto' })
  messageId: string;

  /**
   * Cantidad de SMS enviados (puede ser >1 si el mensaje fue dividido).
   * - Debe ser un número.
   */
  @ApiProperty({ example: 1 })
  @IsNumber({}, { message: 'La cantidad de SMS debe ser un número' })
  smsCount: number;
}

/**
 * DTO que representa la respuesta al enviar uno o varios mensajes SMS.
 */
export class SendSmsResponseDto {
  /**
   * Lista de mensajes enviados con su estado.
   */
  @ApiProperty({ type: [MessageDto] })
  @ValidateNested({ each: true })
  @Type(() => MessageDto)
  messages: MessageDto[];
}
