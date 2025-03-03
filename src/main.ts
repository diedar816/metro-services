import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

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
    SwaggerModule.setup("api", app, document);
    console.log("✅ Swagger configurado correctamente en /api/docs");
  } catch (error) {
    console.error("❌ Error al configurar Swagger:", error);
  }

  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
  console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}/api/docs`);
}

bootstrap();
