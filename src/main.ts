import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar confianza en proxies de OpenShift
  app.set('trust proxy', 1);

  // Habilitar CORS para evitar bloqueos en OpenShift
  app.enableCors({
    origin: '*',
    methods: 'GET,POST,PUT,DELETE,PATCH,OPTIONS',
    allowedHeaders: 'Content-Type,Authorization,x-api-key',
  });

  // Seguridad con Helmet
  app.use(helmet());

  // Rate Limiting: Ahora Express detectará correctamente la IP del usuario en OpenShift
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutos
      max: 100, // Máximo de peticiones por IP
      message: 'Demasiadas solicitudes, intenta más tarde.',
    }),
  );

  // Configurar Swagger
  const config = new DocumentBuilder()
    .setTitle('API Usuarios - OpenShift')
    .setDescription('Documentación de la API en OpenShift')
    .setVersion('1.0')
    .addApiKey({ type: 'apiKey', name: 'x-api-key', in: 'header' }, 'API-KEY')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);

  // Iniciar el servidor en OpenShift
  const PORT = process.env.PORT || 8080;
  await app.listen(PORT, '0.0.0.0');
  console.log(`🚀 API corriendo en: http://<OPENSHIFT_ROUTE>/swagger`);
}

bootstrap();
