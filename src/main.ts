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
  const options: SwaggerDocumentOptions = {
    operationIdFactory: (controllerKey: string, methodKey: string) => methodKey,
  };


const config = new DocumentBuilder()
  .setTitle("API METRO - FGN")
  .setDescription("Definición METRO- FGN, definición de servicios")
  .setVersion("1.0")
  .addBearerAuth()
  .build();
const document = SwaggerModule.createDocument(app, config, options);
SwaggerModule.setup("api", app, document);

const PORT = process.env.PORT || 3000;
await app.listen(PORT);
logger.log(`Application is running on PORT:${PORT}`);
}


bootstrap();
