// Importación de decoradores de NestJS para crear controladores y manejar solicitudes HTTP
import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';

// Importación de decoradores de Swagger para documentar la API
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiSecurity,
} from '@nestjs/swagger';

// Servicio que contiene la lógica para enviar el SMS
import { SmsService } from './sms.service';

// DTOs que definen la estructura del cuerpo de la solicitud y de la respuesta
import { SendSmsDto, SendSmsResponseDto } from './dto/send-sms.dto';

// Guard personalizado para validar el header Authorization
//import { HeaderAuthGuard } from '../auth/header-auth.guard'; // Ajusta la ruta si es necesario

// Etiqueta de Swagger para agrupar y documentar este endpoint en la categoría SMS PRUEBAS
@ApiTags('SMS / PRUEBAS (http://107.20.199.106/restapi/sms/1/text/single)')

// Define el controlador con la ruta base '/sms'
@ApiSecurity('Basic-auth')
@ApiSecurity('Bearer-auth')
@Controller('sms')
export class SmsController {
  constructor(private readonly smsService: SmsService) {}

  // Ruta POST: /sms/send
  @Post('send')
  //@UseGuards(HeaderAuthGuard)
  @ApiOperation({ summary: 'Enviar un SMS' })
  @ApiBody({ type: SendSmsDto })
  @ApiResponse({
    status: 200,
    description: 'SMS enviado correctamente',
    type: SendSmsResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'No autorizado: credenciales inválidas o ausentes',
  })
  @ApiResponse({
    status: 400,
    description: 'Solicitud incorrecta: datos faltantes o mal formateados',
  })
  async sendSms(@Body() body: SendSmsDto, @Request() req): Promise<SendSmsResponseDto> {
    const auth = req.headers['authorization'];
    return this.smsService.sendSms(body, auth);
  }
}
