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
exports.Ausentismo = void 0;
const typeorm_1 = require("typeorm");
let Ausentismo = class Ausentismo {
};
exports.Ausentismo = Ausentismo;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: "NRO_CEDULA" }),
    __metadata("design:type", String)
], Ausentismo.prototype, "numDocumento", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "NRO_NOVEDAD" }),
    __metadata("design:type", String)
], Ausentismo.prototype, "numNovedad", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "FEC_INICIAL" }),
    __metadata("design:type", Date)
], Ausentismo.prototype, "fechaInicial", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "FEC_FINAL" }),
    __metadata("design:type", Date)
], Ausentismo.prototype, "fechaFinal", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "NOM_LICENCIA" }),
    __metadata("design:type", String)
], Ausentismo.prototype, "nomAusentismo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "COD_LICENCIA" }),
    (0, typeorm_1.Column)({ name: "COD_SUB_GRUPO" }),
    __metadata("design:type", String)
], Ausentismo.prototype, "codSubGrupo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "NOM_SUB_GRUPO" }),
    __metadata("design:type", String)
], Ausentismo.prototype, "nomSubGrupo", void 0);
exports.Ausentismo = Ausentismo = __decorate([
    (0, typeorm_1.Entity)({ name: "DATOS_AUSENTISMO", schema: process.env.DB_SCHEMA })
], Ausentismo);
//# sourceMappingURL=ausentismo.entity.js.map