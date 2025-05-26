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
exports.AusentismoDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class AusentismoDto {
}
exports.AusentismoDto = AusentismoDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "123456789" }),
    __metadata("design:type", String)
], AusentismoDto.prototype, "NRO_CEDULA", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "001" }),
    __metadata("design:type", String)
], AusentismoDto.prototype, "NRO_NOVEDAD", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "2024-02-15" }),
    __metadata("design:type", String)
], AusentismoDto.prototype, "FEC_NOVEDAD", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "2024-02-16" }),
    __metadata("design:type", String)
], AusentismoDto.prototype, "FEC_REGISTRO", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "2024-03-01" }),
    __metadata("design:type", String)
], AusentismoDto.prototype, "FEC_INICIAL", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "2024-03-10" }),
    __metadata("design:type", String)
], AusentismoDto.prototype, "FEC_FINAL", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Licencia Médica" }),
    __metadata("design:type", String)
], AusentismoDto.prototype, "NOM_AUSENTISMO", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "005", description: "Código de la licencia" }),
    __metadata("design:type", String)
], AusentismoDto.prototype, "COD_LICENCIA", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "001", description: "Código del subgrupo" }),
    __metadata("design:type", String)
], AusentismoDto.prototype, "COD_SUB_GRUPO", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Subgrupo Ejemplo", description: "Nombre del subgrupo" }),
    __metadata("design:type", String)
], AusentismoDto.prototype, "NOM_SUB_GRUPO", void 0);
//# sourceMappingURL=ausentismo.dto.js.map