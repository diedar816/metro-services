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
exports.UsuarioDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class UsuarioDto {
}
exports.UsuarioDto = UsuarioDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Número de documento del usuario' }),
    __metadata("design:type", String)
], UsuarioDto.prototype, "numDocumento", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nombre del usuario' }),
    __metadata("design:type", String)
], UsuarioDto.prototype, "nombre", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Primer apellido del usuario' }),
    __metadata("design:type", String)
], UsuarioDto.prototype, "primerApellido", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Segundo apellido del usuario', required: false }),
    __metadata("design:type", String)
], UsuarioDto.prototype, "segundoApellido", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Código de la ubicación seccional' }),
    __metadata("design:type", String)
], UsuarioDto.prototype, "codSecUbicacion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Código de la región', required: false }),
    __metadata("design:type", String)
], UsuarioDto.prototype, "codRegi", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nombre de la región', required: false }),
    __metadata("design:type", String)
], UsuarioDto.prototype, "nomRegi", void 0);
//# sourceMappingURL=usuario.dto.js.map