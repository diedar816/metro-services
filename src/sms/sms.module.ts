// Importa el decorador @Module de NestJS, que se utiliza para definir un módulo
import { Module } from '@nestjs/common';

// Importa el controlador que manejará las rutas relacionadas con el envío de SMS
import { SmsController } from './sms.controller';

// Importa el servicio que contiene la lógica para enviar mensajes SMS
import { SmsService } from './sms.service';

// Define el módulo 'SmsModule' usando el decorador @Module
@Module({
  // Lista de controladores que maneja este módulo. En este caso, el controlador de SMS
  controllers: [SmsController],

  // Lista de proveedores disponibles dentro de este módulo. Aquí, el servicio de SMS
  providers: [SmsService],
})
// Exporta el módulo para que pueda ser utilizado en AppModule u otros módulos de la aplicación
export class SmsModule {}
