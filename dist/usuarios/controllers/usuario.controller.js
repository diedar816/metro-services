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
exports.UsuariosController = void 0;
const common_1 = require("@nestjs/common");
const usuarios_service_1 = require("../services/usuarios.service");
const swagger_1 = require("@nestjs/swagger");
const usuario_dto_1 = require("../dto/usuario.dto");
const ausentismo_dto_1 = require("../dto/ausentismo.dto");
const api_key_guard_1 = require("../../guards/api-key.guard");
let UsuariosController = class UsuariosController {
    constructor(usuariosService) {
        this.usuariosService = usuariosService;
    }
    async searchByEmail(email) {
        return this.usuariosService.searchByEmail(email);
    }
    async searchByDocument(numDocumento) {
        return this.usuariosService.searchByDocument(numDocumento);
    }
    async searchByName(nombres, primerApellido, segundoApellido) {
        return this.usuariosService.searchByName(nombres, primerApellido, segundoApellido);
    }
    async searchFull(numDocumento, nombres, primerApellido, segundoApellido) {
        return this.usuariosService.searchFull(numDocumento, nombres, primerApellido, segundoApellido);
    }
    async searchAusentismo(numDocumento, fechaInicio, fechaFinal) {
        const ausentismo = await this.usuariosService.searchAusentismo(numDocumento, fechaInicio, fechaFinal);
        if (ausentismo.length === 0) {
            throw new common_1.NotFoundException("No existe ausentismo del funcionario en el rango de fechas");
        }
        return ausentismo;
    }
};
exports.UsuariosController = UsuariosController;
__decorate([
    (0, common_1.Get)("/searchByEmail"),
    (0, swagger_1.ApiOperation)({ summary: "Buscar usuario por correo electrónico" }),
    (0, swagger_1.ApiQuery)({ name: "email", required: true }),
    (0, swagger_1.ApiResponse)({ status: 200, type: usuario_dto_1.UsuarioDto }),
    __param(0, (0, common_1.Query)("email")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsuariosController.prototype, "searchByEmail", null);
__decorate([
    (0, common_1.Get)("/searchByDocument"),
    (0, swagger_1.ApiOperation)({ summary: "Buscar usuario por número de documento" }),
    (0, swagger_1.ApiQuery)({ name: "numDocumento", required: true }),
    (0, swagger_1.ApiResponse)({ status: 200, type: usuario_dto_1.UsuarioDto }),
    __param(0, (0, common_1.Query)("numDocumento")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsuariosController.prototype, "searchByDocument", null);
__decorate([
    (0, common_1.Get)("/searchByName"),
    (0, swagger_1.ApiOperation)({ summary: "Buscar usuario por nombre y apellido" }),
    (0, swagger_1.ApiQuery)({ name: "nombres", required: true }),
    (0, swagger_1.ApiQuery)({ name: "primerApellido", required: true }),
    (0, swagger_1.ApiQuery)({ name: "segundoApellido", required: false }),
    (0, swagger_1.ApiResponse)({ status: 200, type: usuario_dto_1.UsuarioDto }),
    __param(0, (0, common_1.Query)("nombres")),
    __param(1, (0, common_1.Query)("primerApellido")),
    __param(2, (0, common_1.Query)("segundoApellido")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], UsuariosController.prototype, "searchByName", null);
__decorate([
    (0, common_1.Get)("/searchFull"),
    (0, swagger_1.ApiOperation)({ summary: "Buscar usuario por documento o por nombre" }),
    (0, swagger_1.ApiQuery)({ name: "numDocumento", required: false }),
    (0, swagger_1.ApiQuery)({ name: "nombres", required: false }),
    (0, swagger_1.ApiQuery)({ name: "primerApellido", required: false }),
    (0, swagger_1.ApiQuery)({ name: "segundoApellido", required: false }),
    (0, swagger_1.ApiResponse)({ status: 200, type: usuario_dto_1.UsuarioDto }),
    __param(0, (0, common_1.Query)("numDocumento")),
    __param(1, (0, common_1.Query)("nombres")),
    __param(2, (0, common_1.Query)("primerApellido")),
    __param(3, (0, common_1.Query)("segundoApellido")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], UsuariosController.prototype, "searchFull", null);
__decorate([
    (0, common_1.Get)("/searchAusentismo"),
    (0, swagger_1.ApiOperation)({
        summary: "Buscar ausentismo por número de documento y rango de fechas",
    }),
    (0, swagger_1.ApiQuery)({ name: "numDocumento", required: true }),
    (0, swagger_1.ApiQuery)({
        name: "fechaInicio",
        required: true,
        description: "Fecha de inicio en formato DD-MM-YYYY",
    }),
    (0, swagger_1.ApiQuery)({
        name: "fechaFinal",
        required: true,
        description: "Fecha final en formato DD-MM-YYYY",
    }),
    (0, swagger_1.ApiResponse)({ status: 200, type: [ausentismo_dto_1.AusentismoDto] }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: "No existe ausentismo para el funcionario en el rango de fechas",
    }),
    __param(0, (0, common_1.Query)("numDocumento")),
    __param(1, (0, common_1.Query)("fechaInicio")),
    __param(2, (0, common_1.Query)("fechaFinal")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], UsuariosController.prototype, "searchAusentismo", null);
exports.UsuariosController = UsuariosController = __decorate([
    (0, swagger_1.ApiTags)("Kactus - Usuarios"),
    (0, common_1.Controller)("usuarios"),
    (0, common_1.UseGuards)(api_key_guard_1.ApiKeyGuard),
    (0, swagger_1.ApiSecurity)("API-KEY"),
    __metadata("design:paramtypes", [usuarios_service_1.UsuariosService])
], UsuariosController);
//# sourceMappingURL=usuario.controller.js.map