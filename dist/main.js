"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const swagger_1 = require("@nestjs/swagger");
const helmet_1 = require("helmet");
const express_rate_limit_1 = require("express-rate-limit");
const common_1 = require("@nestjs/common");
async function setupSwagger(app) {
    try {
        const config = new swagger_1.DocumentBuilder()
            .setTitle("API de Usuarios")
            .setDescription("Documentación de la API de Usuarios para Satélite, Viáticos y Kactus.")
            .setVersion("1.0")
            .addApiKey({ type: "apiKey", name: "x-api-key", in: "header" }, "API-KEY")
            .addTag("Usuarios", "Endpoints generales de usuarios")
            .addTag("SATÉLITE - Usuarios", "Endpoints específicos para Satélite")
            .addTag("VIÁTICOS - Usuarios", "Endpoints específicos para Viáticos")
            .build();
        const document = swagger_1.SwaggerModule.createDocument(app, config);
        swagger_1.SwaggerModule.setup("api", app, document);
        console.log("✅ Swagger configurado correctamente en /api/docs");
    }
    catch (error) {
        console.error("❌ Error al configurar Swagger:", error);
    }
}
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use((0, helmet_1.default)({ contentSecurityPolicy: false }));
    app.use((0, express_rate_limit_1.default)({
        windowMs: 15 * 60 * 1000,
        max: 100,
        standardHeaders: true,
        legacyHeaders: false,
        message: "Demasiadas solicitudes desde esta IP, intente nuevamente más tarde.",
    }));
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
    await app.init();
    await setupSwagger(app);
    const PORT = process.env.PORT || 3000;
    await app.listen(PORT);
    console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}/api/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map