"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuariosModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const usuarios_service_1 = require("./services/usuarios.service");
const usuario_entity_1 = require("./entities/usuario.entity");
const satelite_controller_1 = require("./controllers/satelite.controller");
const viaticos_controller_1 = require("./controllers/viaticos.controller");
const usuario_controller_1 = require("./controllers/usuario.controller");
const ausentismo_entity_1 = require("./entities/ausentismo.entity");
const ausentismo_controller_1 = require("./controllers/ausentismo.controller");
const core_1 = require("@nestjs/core");
const monitor_interceptor_1 = require("../common/interceptors/monitor.interceptor");
let UsuariosModule = class UsuariosModule {
};
exports.UsuariosModule = UsuariosModule;
exports.UsuariosModule = UsuariosModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([usuario_entity_1.Usuario, ausentismo_entity_1.Ausentismo])],
        providers: [
            usuarios_service_1.UsuariosService,
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: monitor_interceptor_1.MonitorInterceptor,
            },
        ],
        controllers: [
            usuario_controller_1.UsuariosController,
            satelite_controller_1.SateliteController,
            viaticos_controller_1.ViaticosController,
            ausentismo_controller_1.AusentismoController,
        ],
        exports: [usuarios_service_1.UsuariosService],
    })
], UsuariosModule);
//# sourceMappingURL=usuarios.module.js.map