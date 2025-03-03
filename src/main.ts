import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Protección contra ataques comunes con Helmet (Swagger necesita ajustes en CSP)
  app.use(helmet({ contentSecurityPolicy: false }));

  // Rate Limiting: Máximo 100 peticiones cada 15 minutos por IP
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutos
      max: 100, // Límite de solicitudes
      standardHeaders: true, // Devuelve información en los headers de respuesta
      legacyHeaders: false, // Desactiva los headers de X-RateLimit
      message:
        "Demasiadas solicitudes desde esta IP, intente nuevamente más tarde.",
    }),
  );

  // Validaciones globales
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );

  try {
    // Configuración de Swagger
    const config = new DocumentBuilder()
      .setTitle("API de Usuarios")
      .setDescription(
        "Documentación de la API de Usuarios para Satélite, Viáticos y Kactus.",
      )
      .setVersion("1.0")
      .addApiKey({ type: "apiKey", name: "x-api-key", in: "header" }, "API-KEY")
      .addTag("Usuarios", "Endpoints generales de usuarios")
      .addTag("SATÉLITE - Usuarios", "Endpoints específicos para Satélite")
      .addTag("VIÁTICOS - Usuarios", "Endpoints específicos para Viáticos")
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup("api/docs", app, document);
    console.log("✅ Swagger configurado correctamente en /api/docs");
  } catch (error) {
    console.error("❌ Error al configurar Swagger:", error);
  }

  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
  console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}/api/docs`);
}

bootstrap();
