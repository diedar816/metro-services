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
exports.ViaticosController = void 0;
const common_1 = require("@nestjs/common");
const usuarios_service_1 = require("../services/usuarios.service");
const swagger_1 = require("@nestjs/swagger");
const api_key_guard_1 = require("../../guards/api-key.guard");
const ausentismo_dto_1 = require("../dto/ausentismo.dto");
const info_usuarios_dto_1 = require("../dto/info-usuarios.dto");
let ViaticosController = class ViaticosController {
    constructor(usuariosService) {
        this.usuariosService = usuariosService;
    }
    async searchFull(numDocumento, nombres, primerApellido, segundoApellido) {
        const result = await this.usuariosService.searchFull(numDocumento, nombres, primerApellido, segundoApellido);
        return {
            NUM_DOCUMENTO: result.NUM_DOCUMENTO,
            NOM_NOMBRES: result.NOM_NOMBRES,
            NOM_PRI_APELLIDO: result.NOM_PRI_APELLIDO
        };
    }
    async searchAusentismo(numDocumento, fechaInicio, fechaFinal) {
        const ausentismo = await this.usuariosService.searchAusentismo(numDocumento, fechaInicio, fechaFinal);
        if (ausentismo.length === 0) {
            throw new common_1.NotFoundException("No existe ausentismo del funcionario en el rango de fechas");
        }
        return ausentismo;
    }
};
exports.ViaticosController = ViaticosController;
__decorate([
    (0, common_1.Get)('/searchFull'),
    (0, swagger_1.ApiOperation)({
        summary: 'Buscar usuario en VIÁTICOS por documento o nombre',
        description: 'Busca un usuario por número de documento o por nombre y apellidos.'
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
        description: 'Información básica del funcionario'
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
], ViaticosController.prototype, "searchFull", null);
__decorate([
    (0, common_1.Get)("/searchAusentismo"),
    (0, swagger_1.ApiOperation)({
        summary: "Buscar ausentismo por número de documento y rango de fechas",
    }),
    (0, swagger_1.ApiQuery)({ name: "numDocumento", required: true }),
    (0, swagger_1.ApiQuery)({ name: "fechaInicio", required: true }),
    (0, swagger_1.ApiQuery)({ name: "fechaFinal", required: true }),
    (0, swagger_1.ApiResponse)({ status: 200, type: [ausentismo_dto_1.AusentismoDto] }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: "No existe ausentismo para el funcionario en el rango de fechas especificado",
    }),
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
], ViaticosController.prototype, "searchAusentismo", null);
exports.ViaticosController = ViaticosController = __decorate([
    (0, swagger_1.ApiTags)("VIÁTICOS - Usuarios"),
    (0, common_1.Controller)("viaticos/usuarios"),
    (0, common_1.UseGuards)(api_key_guard_1.ApiKeyGuard),
    (0, swagger_1.ApiSecurity)("API-KEY"),
    __metadata("design:paramtypes", [usuarios_service_1.UsuariosService])
], ViaticosController);
//# sourceMappingURL=viaticos.controller.js.map