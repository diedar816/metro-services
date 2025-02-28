import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: '*',
    methods: 'GET,POST,PUT,DELETE,PATCH,OPTIONS',
    allowedHeaders: 'Content-Type,Authorization,x-api-key',
  });

  // Protección contra ataques comunes con Helmet
  app.use(helmet());

  // Rate Limiting: Máximo 100 peticiones cada 15 minutos por IP
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutos
      max: 100, // Límite de solicitudes
      standardHeaders: true, // Devuelve información en los headers de respuesta
      legacyHeaders: false, // Desactiva los headers de X-RateLimit
      message:
        "Demasiadas solicitudes desde esta IP, intente nuevamente más tarde.",
    })
  );
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })
  );

  const config = new DocumentBuilder()
    .setTitle("API de Usuarios")
    .setDescription(
      "Documentación de la API de Usuarios para Satélite, Viáticos y Kactus."
    )
    .setVersion("1.0")
    .addApiKey(
      { type: "apiKey", name: "x-api-key", in: "header" },
      "API-KEY" // Definir el esquema de seguridad
    )
    .addTag("Usuarios", "Endpoints generales de usuarios")
    .addTag(
      "SATÉLITE - Usuarios",
      "Endpoints específicos para el sistema Satélite"
    )
    .addTag(
      "VIÁTICOS - Usuarios",
      "Endpoints específicos para el sistema Viáticos"
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document);

  const PORT = process.env.PORT || 8080;
  await app.listen(PORT, '0.0.0.0');
  console.log(`🚀 API corriendo en: http://<OPENSHIFT_ROUTE>/swagger`);
}

bootstrap();
