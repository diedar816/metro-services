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
exports.Usuario = void 0;
const typeorm_1 = require("typeorm");
let Usuario = class Usuario {
};
exports.Usuario = Usuario;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'NUM_DOCUMENTO' }),
    __metadata("design:type", String)
], Usuario.prototype, "numDocumento", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'NOM_NOMBRES' }),
    __metadata("design:type", String)
], Usuario.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'NOM_PRI_APELLIDO' }),
    __metadata("design:type", String)
], Usuario.prototype, "primerApellido", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'NOM_SEG_APELLIDO' }),
    __metadata("design:type", String)
], Usuario.prototype, "segundoApellido", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'COD_SEC_UBICACION' }),
    __metadata("design:type", String)
], Usuario.prototype, "codSecUbicacion", void 0);
exports.Usuario = Usuario = __decorate([
    (0, typeorm_1.Entity)({ name: 'DATOS_FUNCIONARIO', schema: process.env.DB_SCHEMA })
], Usuario);
//# sourceMappingURL=usuario.entity.js.map