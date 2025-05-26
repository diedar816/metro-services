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
const monitor_decorator_1 = require("../../common/decorators/monitor.decorator");
let UsuariosService = UsuariosService_1 = class UsuariosService {
    constructor(usuarioRepository, ausentismoRepository) {
        this.usuarioRepository = usuarioRepository;
        this.ausentismoRepository = ausentismoRepository;
        this.logger = new common_1.Logger(UsuariosService_1.name);
    }
    async searchByEmail(email) {
        if (!email) {
            throw new common_1.NotFoundException("El correo electrónico es requerido");
        }
        try {
            const query = `
        SELECT NUM_DOCUMENTO, NOM_NOMBRES, NOM_PRI_APELLIDO, NOM_SEG_APELLIDO,
               COD_CARGO, NOM_CARGO, COD_DEP_UBICACION, NOM_DEP_UBICACION, NOM_CORREO , NOM_EST_PLANTA , 
        FROM kctinter.datos_funcionario
        WHERE NOM_CORREO = :email AND COD_EST_PLANTA = 'A'
      `;
            const result = await this.usuarioRepository.query(query, [email]);
            if (result.length === 0) {
                throw new common_1.NotFoundException("No existe funcionario con ese correo");
            }
            return result[0];
        }
        catch (error) {
            this.logger.error(`Error al buscar por email: ${error.message}`);
            if (error instanceof common_1.NotFoundException) {
                throw error;
            }
            throw new common_1.NotFoundException("Error al consultar funcionario por correo");
        }
    }
    async searchByDocument(numDocumento) {
        if (!numDocumento) {
            throw new common_1.NotFoundException("El número de documento es requerido");
        }
        try {
            const query = `
        SELECT f.NUM_DOCUMENTO, f.NOM_NOMBRES, f.NOM_PRI_APELLIDO, f.NOM_SEG_APELLIDO,
               f.COD_CARGO, f.NOM_CARGO, f.COD_DEP_UBICACION, f.NOM_DEP_UBICACION, f.NOM_EST_PLANTA,f.COD_SEC_PLANTA, f.NOM_SEC_PLANTA, 
               f.COD_SEC_UBICACION, f.NOM_SEC_UBICACION, s.NOM_REGI, s.COD_REGI 
        FROM kctinter.datos_funcionario f
        LEFT JOIN kctinter.datos_seccionales s ON f.COD_SEC_UBICACION = s.COD_SECC
        WHERE f.NUM_DOCUMENTO = :1 AND f.COD_EST_PLANTA = 'A'
      `;
            const result = await this.usuarioRepository.query(query, [numDocumento]);
            if (result.length === 0) {
                throw new common_1.NotFoundException("No existe funcionario con esa identificación");
            }
            return result[0];
        }
        catch (error) {
            this.logger.error(`Error al buscar por documento: ${error.message}`);
            if (error instanceof common_1.NotFoundException) {
                throw error;
            }
            throw new common_1.NotFoundException("Error al consultar funcionario por documento");
        }
    }
    async searchByName(nombres, primerApellido, segundoApellido) {
        if (!nombres || !primerApellido) {
            throw new common_1.NotFoundException("El nombre y primer apellido son requeridos");
        }
        try {
            const query = `
        SELECT f.NUM_DOCUMENTO, f.NOM_NOMBRES, f.NOM_PRI_APELLIDO, f.NOM_SEG_APELLIDO,
               f.COD_CARGO, f.NOM_CARGO, f.COD_DEP_UBICACION, f.NOM_DEP_UBICACION, f.NOM_EST_PLANTA,f.COD_SEC_PLANTA, f.NOM_SEC_PLANTA,
               f.COD_SEC_UBICACION, f.NOM_SEC_UBICACION, s.NOM_REGI, s.COD_REGI
        FROM kctinter.datos_funcionario f
        LEFT JOIN kctinter.datos_seccionales s ON f.COD_SEC_UBICACION = s.COD_SECC
        WHERE LOWER(f.NOM_NOMBRES) LIKE LOWER(:nombres)
        AND LOWER(f.NOM_PRI_APELLIDO) LIKE LOWER(:primerApellido)
        ${segundoApellido ? `AND LOWER(f.NOM_SEG_APELLIDO) LIKE LOWER(:segundoApellido)` : ""}
        AND f.COD_EST_PLANTA = 'A'
      `;
            const parameters = [`%${nombres}%`, `%${primerApellido}%`];
            if (segundoApellido)
                parameters.push(`%${segundoApellido}%`);
            const result = await this.usuarioRepository.query(query, parameters);
            if (result.length === 0) {
                throw new common_1.NotFoundException("No existe funcionario con esos criterios de búsqueda");
            }
            return result[0];
        }
        catch (error) {
            this.logger.error(`Error al buscar por nombre: ${error.message}`);
            if (error instanceof common_1.NotFoundException) {
                throw error;
            }
            throw new common_1.NotFoundException("Error al consultar funcionario por nombre");
        }
    }
    async searchAbsense(numDocumento) {
        if (!numDocumento) {
            throw new common_1.NotFoundException("El número de documento es requerido");
        }
        try {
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
        catch (error) {
            this.logger.error(`Error al buscar ausentismo: ${error.message}`);
            if (error instanceof common_1.NotFoundException) {
                throw error;
            }
            throw new common_1.NotFoundException("Error al consultar ausentismo");
        }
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
        if (!numDocumento || !fechaInicio || !fechaFinal) {
            throw new common_1.NotFoundException("Debe proporcionar el número de documento y el rango de fechas");
        }
        const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
        if (!dateRegex.test(fechaInicio) || !dateRegex.test(fechaFinal)) {
            throw new common_1.NotFoundException("El formato de fecha debe ser DD/MM/YYYY");
        }
        const query = `
      SELECT NRO_CEDULA, NRO_NOVEDAD, FEC_NOVEDAD, FEC_REGISTRO, FEC_INICIAL, FEC_FINAL, NOM_LICENCIA, COD_LICENCIA, COD_SUB_GRUPO, NOM_SUB_GRUPO
      FROM kctinter.datos_ausentismos
      WHERE NRO_CEDULA = :1
        AND NOT (
          FEC_FINAL < TO_DATE(:2, 'DD/MM/YYYY')
          OR 
          FEC_INICIAL > TO_DATE(:3, 'DD/MM/YYYY')
        )
      ORDER BY FEC_INICIAL ASC
    `;
        try {
            const result = await this.ausentismoRepository.query(query, [
                numDocumento,
                fechaInicio,
                fechaFinal,
            ]);
            if (result.length === 0) {
                throw new common_1.NotFoundException("No se encontraron registros de ausentismo para el rango de fechas especificado");
            }
            const formattedResult = result.map(item => {
                const formatDate = (dateString) => {
                    if (!dateString)
                        return null;
                    const date = new Date(dateString);
                    const day = String(date.getDate()).padStart(2, '0');
                    const month = String(date.getMonth() + 1).padStart(2, '0');
                    const year = date.getFullYear();
                    return `${day}/${month}/${year}`;
                };
                return {
                    ...item,
                    FEC_NOVEDAD: formatDate(item.FEC_NOVEDAD),
                    FEC_REGISTRO: formatDate(item.FEC_REGISTRO),
                    FEC_INICIAL: formatDate(item.FEC_INICIAL),
                    FEC_FINAL: formatDate(item.FEC_FINAL),
                };
            });
            return formattedResult;
        }
        catch (error) {
            this.logger.error(`Error al buscar ausentismo: ${error.message}`);
            if (error instanceof common_1.NotFoundException) {
                throw error;
            }
            throw new common_1.NotFoundException("Error al consultar los registros de ausentismo");
        }
    }
};
exports.UsuariosService = UsuariosService;
__decorate([
    (0, monitor_decorator_1.Monitor)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsuariosService.prototype, "searchByEmail", null);
__decorate([
    (0, monitor_decorator_1.Monitor)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsuariosService.prototype, "searchByDocument", null);
__decorate([
    (0, monitor_decorator_1.Monitor)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], UsuariosService.prototype, "searchByName", null);
__decorate([
    (0, monitor_decorator_1.Monitor)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsuariosService.prototype, "searchAbsense", null);
__decorate([
    (0, monitor_decorator_1.Monitor)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], UsuariosService.prototype, "searchFull", null);
__decorate([
    (0, monitor_decorator_1.Monitor)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], UsuariosService.prototype, "searchAusentismo", null);
exports.UsuariosService = UsuariosService = UsuariosService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(usuario_entity_1.Usuario)),
    __param(1, (0, typeorm_1.InjectRepository)(ausentismo_entity_1.Ausentismo)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], UsuariosService);
//# sourceMappingURL=usuarios.service.js.map