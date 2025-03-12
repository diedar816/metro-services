"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LdapController = void 0;
const common_1 = require("@nestjs/common");
const usuarios_service_1 = require("../services/usuarios.service");
const swagger_1 = require("@nestjs/swagger");
const api_key_guard_1 = require("../../guards/api-key.guard");
const info_usuarios_dto_1 = require("../dto/info-usuarios.dto");
let LdapController = class LdapController {
    constructor(usuariosService) {
        this.usuariosService = usuariosService;
    }
    async searchFull(numDocumento, nombres, primerApellido, segundoApellido) {
        return this.usuariosService.searchFull(numDocumento, nombres, primerApellido, segundoApellido);
    }
};
exports.LdapController = LdapController;
__decorate([
    (0, common_1.Get)('/searchFull'),
    (0, swagger_1.ApiOperation)({
        summary: 'Buscar usuario en LDAP por documento o nombre',
        description: 'Busca un usuario por número de documento o por nombre y apellidos. Incluye información de regional.'
    }),
    (0, swagger_1.ApiQuery)({
        name: 'numDocumento',
        required: false,
        description: 'Número de documento del funcionario'
    }),
    (0, swagger_1.ApiQuery)({
        name: 'nombres',
        required: false,
        description: 'Nombres del funcionario'
    }),
    (0, swagger_1.ApiQuery)({
        name: 'primerApellido',
        required: false,
        description: 'Primer apellido del funcionario'
    }),
    (0, swagger_1.ApiQuery)({
        name: 'segundoApellido',
        required: false,
        description: 'Segundo apellido del funcionario'
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        type: info_usuarios_dto_1.InfoUsuariosDto,
        description: 'Información completa del funcionario incluyendo datos de regional'
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'No se encontró el funcionario con los criterios especificados'
    }),
    __param(0, (0, common_1.Query)('numDocumento')),
    __param(1, (0, common_1.Query)('nombres')),
    __param(2, (0, common_1.Query)('primerApellido')),
    __param(3, (0, common_1.Query)('segundoApellido')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], LdapController.prototype, "searchFull", null);
exports.LdapController = LdapController = __decorate([
    (0, swagger_1.ApiTags)('LDAP - Usuarios'),
    (0, common_1.Controller)('ldap/usuarios'),
    (0, common_1.UseGuards)(api_key_guard_1.ApiKeyGuard),
    (0, swagger_1.ApiSecurity)('API-KEY'),
    (0, swagger_1.ApiExtraModels)(info_usuarios_dto_1.InfoUsuariosDto),
    __metadata("design:paramtypes", [usuarios_service_1.UsuariosService])
], LdapController);
//# sourceMappingURL=ldap.controller.js.map