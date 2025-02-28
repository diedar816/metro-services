import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);


  const configService = app.get(ConfigService);
  // Habilitar CORS para evitar bloqueos en OpenShift
  app.enableCors({
    origin: '*',
    methods: 'GET,POST,PUT,DELETE,PATCH,OPTIONS',
    allowedHeaders: 'Content-Type,Authorization,x-api-key',
  });


  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.useGlobalFilters(new HttpExceptionFilter());

  // Configurar Swagger
  const config = new DocumentBuilder()
  .setTitle("API metro nest - FGN")
  .setDescription("Definición METRO- FGN, definición de servicios")
  .setVersion("1.0")
  .addBearerAuth()
  .build();
const document = SwaggerModule.createDocument(app, config, options);
SwaggerModule.setup("api", app, document);

  // Iniciar el servidor en OpenShift
  const PORT = process.env.PORT || 8080;
  await app.listen(port);
  logger.log(`🚀 Application is running on: http://localhost:${port}`);

  console.log(`🚀 API corriendo en: http://<OPENSHIFT_ROUTE>/swagger`);
}

bootstrap();
