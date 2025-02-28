import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerDocumentOptions, SwaggerModule } from '@nestjs/swagger';
import { Logger, ValidationPipe } from "@nestjs/common";
import helmet from "helmet";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Main');

  // Seguridad con Helmet (excluir CSP para Swagger)
  app.use(
    helmet({
      contentSecurityPolicy: false, // Swagger falla con CSP activado
    })
  );

  // Habilitar CORS para permitir acceso externo a Swagger
  app.enableCors({
    origin: "*",
    allowedHeaders: ["Content-Type", "Authorization", "x-api-key"],
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  });

  // Habilitar validación de DTOs en toda la API
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })
  );

  // Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle("API de Usuarios")
    .setDescription(
      "Documentación de la API para la gestión de usuarios en Kactus, Satélite y Viáticos."
    )
    .setVersion("1.0")
    .addApiKey({ type: "apiKey", name: "x-api-key", in: "header" }, "API-KEY") // Protección con API Key
    .addTag("Usuarios", "Endpoints generales de usuarios")
    .addTag("SATÉLITE - Usuarios", "Endpoints específicos para Satélite")
    .addTag("VIÁTICOS - Usuarios", "Endpoints específicos para Viáticos")
    .build();

const config = new DocumentBuilder()
  .setTitle("API SATELITE - FGN")
  .setDescription("Definición SATELITE- FGN, definición de servicios")
  .setVersion("1.0")
  .addBearerAuth()
  .build();
const document = SwaggerModule.createDocument(app, config, options);
SwaggerModule.setup("api", app, document);

const port = configService.get('PORT') || 3006;
await app.listen(port);
logger.log(`Application is running on PORT:${port}`);
}


bootstrap();
