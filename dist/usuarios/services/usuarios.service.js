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
var UsuariosService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuariosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const usuario_entity_1 = require("../entities/usuario.entity");
const ausentismo_entity_1 = require("../entities/ausentismo.entity");
let UsuariosService = UsuariosService_1 = class UsuariosService {
    constructor(usuarioRepository, ausentismoRepository) {
        this.usuarioRepository = usuarioRepository;
        this.ausentismoRepository = ausentismoRepository;
        this.logger = new common_1.Logger(UsuariosService_1.name);
    }
    async searchByEmail(email) {
        const query = `
      SELECT NUM_DOCUMENTO, NOM_NOMBRES, NOM_PRI_APELLIDO, NOM_SEG_APELLIDO,
             COD_CARGO, NOM_CARGO, COD_DEP_UBICACION, NOM_DEP_UBICACION, NOM_CORREO
      FROM kctinter.datos_funcionario
      WHERE NOM_CORREO = :email AND COD_EST_PLANTA = 'A'
    `;
        const result = await this.usuarioRepository.query(query, [email]);
        if (result.length === 0) {
            throw new common_1.NotFoundException("No existe funcionario con ese correo");
        }
        return result[0];
    }
    async searchByDocument(numDocumento) {
        const query = `
      SELECT NUM_DOCUMENTO, NOM_NOMBRES, NOM_PRI_APELLIDO, NOM_SEG_APELLIDO,
             COD_CARGO, NOM_CARGO, COD_DEP_UBICACION, NOM_DEP_UBICACION
      FROM kctinter.datos_funcionario
      WHERE NUM_DOCUMENTO = :numDocumento AND COD_EST_PLANTA = 'A'
    `;
        const result = await this.usuarioRepository.query(query, [numDocumento]);
        if (result.length === 0) {
            throw new common_1.NotFoundException("No existe funcionario con esa identificación");
        }
        return result[0];
    }
    async searchByName(nombres, primerApellido, segundoApellido) {
        const query = `
      SELECT NUM_DOCUMENTO, NOM_NOMBRES, NOM_PRI_APELLIDO, NOM_SEG_APELLIDO,
             COD_CARGO, NOM_CARGO, COD_DEP_UBICACION, NOM_DEP_UBICACION
      FROM kctinter.datos_funcionario
      WHERE LOWER(NOM_NOMBRES) LIKE LOWER(:nombres)
      AND LOWER(NOM_PRI_APELLIDO) LIKE LOWER(:primerApellido)
      ${segundoApellido ? `AND LOWER(NOM_SEG_APELLIDO) LIKE LOWER(:segundoApellido)` : ""}
      AND COD_EST_PLANTA = 'A'
    `;
        const parameters = [`%${nombres}%`, `%${primerApellido}%`];
        if (segundoApellido)
            parameters.push(`%${segundoApellido}%`);
        const result = await this.usuarioRepository.query(query, parameters);
        if (result.length === 0) {
            throw new common_1.NotFoundException("No existe funcionario con esos criterios de búsqueda");
        }
        return result;
    }
    async searchAbsense(numDocumento) {
        const query = `
      SELECT NUM_DOCUMENTO, COD_EST_PLANTA, NOM_EST_AUSENTISMO,
             COD_TIP_AUSENTISMO, NOM_TIP_AUSENTISMO,
             FEC_INI_AUSENTISMO, FEC_FIN_AUSENTISMO
      FROM kctinter.datos_funcionario
      WHERE NUM_DOCUMENTO = :numDocumento
    `;
        const result = await this.ausentismoRepository.query(query, [numDocumento]);
        if (result.length === 0) {
            throw new common_1.NotFoundException("No existe funcionario con esa identificación");
        }
        return result;
    }
    async searchFull(numDocumento, nombres, primerApellido, segundoApellido) {
        if (numDocumento) {
            return this.searchByDocument(numDocumento);
        }
        else if (nombres && primerApellido) {
            return this.searchByName(nombres, primerApellido, segundoApellido);
        }
        else {
            throw new common_1.NotFoundException("Debe proporcionar un documento o un nombre y apellido para la búsqueda");
        }
    }
    async searchAusentismo(numDocumento, fechaInicio, fechaFinal) {
        const query = `
      SELECT NRO_CEDULA, NRO_NOVEDAD, FEC_NOVEDAD, FEC_REGISTRO, FEC_INICIAL, FEC_FINAL, NOM_LICENCIA
      FROM kctinter.datos_ausentismos
      WHERE NRO_CEDULA = :1
        AND FEC_INICIAL >= TO_DATE(:2, 'DD/MM/YYYY')
        AND FEC_FINAL <= TO_DATE(:3, 'DD/MM/YYYY')
    `;
        return await this.ausentismoRepository.query(query, [
            numDocumento,
            fechaInicio,
            fechaFinal,
        ]);
    }
};
exports.UsuariosService = UsuariosService;
exports.UsuariosService = UsuariosService = UsuariosService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(usuario_entity_1.Usuario)),
    __param(1, (0, typeorm_1.InjectRepository)(ausentismo_entity_1.Ausentismo)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], UsuariosService);
//# sourceMappingURL=usuarios.service.js.map