import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { ValidationPipe } from "@nestjs/common";
import helmet from "helmet";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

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

  const document = SwaggerModule.createDocument(app, config);

  // Ruta correcta para Swagger
  SwaggerModule.setup("api/docs", app, document, {
    swaggerOptions: {
      persistAuthorization: true, // Mantiene la API Key en Swagger
    },
  });

  // Exponer la documentación en JSON y YAML
  app.getHttpAdapter().get('/api-docs-json', (req, res) => res.json(document));
  app.getHttpAdapter().get('/api-docs.yaml', (req, res) => res.type('text/yaml').send(document));

  // Iniciar el servidor
  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
  console.log(`🚀 API corriendo en: http://localhost:${PORT}/api/docs`);
}

bootstrap();
