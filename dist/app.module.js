"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const database_config_1 = require("./config/database.config");
const usuarios_module_1 = require("./usuarios/usuarios.module");
const seccionales_module_1 = require("./seccionales/seccionales.module");
const usuario_controller_1 = require("./usuarios/controllers/usuario.controller");
const satelite_controller_1 = require("./usuarios/controllers/satelite.controller");
const viaticos_controller_1 = require("./usuarios/controllers/viaticos.controller");
const api_key_middleware_1 = require("./middlewares/api-key.middleware");
const config_1 = require("@nestjs/config");
const ausentismo_controller_1 = require("./usuarios/controllers/ausentismo.controller");
const ldap_controller_1 = require("./usuarios/controllers/ldap.controller");
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(api_key_middleware_1.ApiKeyMiddleware).forRoutes("*");
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot(),
            typeorm_1.TypeOrmModule.forRoot(database_config_1.typeOrmConfig),
            usuarios_module_1.UsuariosModule,
            seccionales_module_1.SeccionalesModule,
        ],
        controllers: [
            usuario_controller_1.UsuariosController,
            satelite_controller_1.SateliteController,
            viaticos_controller_1.ViaticosController,
            ausentismo_controller_1.AusentismoController,
            ldap_controller_1.LdapController
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map