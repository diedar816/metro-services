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
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfoUsuariosDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class InfoUsuariosDto {
}
exports.InfoUsuariosDto = InfoUsuariosDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '1018444032423' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "NUM_DOCUMENTO", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'JUAN CARLOS' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "NOM_NOMBRES", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'PEREZ' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "NOM_PRI_APELLIDO", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'GARCIA', required: false, nullable: true }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "NOM_SEG_APELLIDO", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '491001' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "COD_CARGO", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'TECNICO I' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "NOM_CARGO", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '914' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "COD_DEP_UBICACION", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'SUBDIRECCIÓN DE TICS' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "NOM_DEP_UBICACION", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '01' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "COD_SEC_UBICACION", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'MEDELLIN' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "NOM_SEC_UBICACION", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'ANTIOQUIA' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "NOM_REGI", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '1' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "COD_REGI", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '1' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "COD_SEC_PLANTA", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '1' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "NOM_SEC_PLANTA", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'ACTIVO' }),
    __metadata("design:type", String)
], InfoUsuariosDto.prototype, "NOM_EST_PLANTA", void 0);
//# sourceMappingURL=info-usuarios.dto.js.map