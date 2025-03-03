import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuración global de validaciones
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );

  // Middleware para excluir la ruta de Swagger de helmet
  app.use((req, res, next) => {
    if (req.originalUrl.startsWith("/api/docs")) {
      return next();
    }
    helmet({ contentSecurityPolicy: false })(req, res, next);
  });

  // Middleware para excluir la ruta de Swagger del rateLimit
  app.use((req, res, next) => {
    if (req.originalUrl.startsWith("/api/docs")) {
      return next();
    }
    rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutos
      max: 100, // Límite de solicitudes
      standardHeaders: true,
      legacyHeaders: false,
      message:
        "Demasiadas solicitudes desde esta IP, intente nuevamente más tarde.",
    })(req, res, next);
  });

  // Configuración de Swagger
  const swaggerOptions = new DocumentBuilder()
    .setTitle("API de Usuarios")
    .setDescription(
      "Documentación de la API de Usuarios para Satélite, Viáticos y Kactus.",
    )
    .setVersion("1.0")
    .addApiKey({ type: "apiKey", name: "x-api-key", in: "header" }, "API-KEY")
    .build();

  const document = SwaggerModule.createDocument(app, swaggerOptions);
  SwaggerModule.setup("api/docs", app, document, {
    customSiteTitle: "API de Usuarios",
    swaggerOptions: {
      docExpansion: "none",
      persistAuthorization: true,
    },
  });

  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📖 Swagger docs en http://localhost:${PORT}/api/docs`);
}

bootstrap();
