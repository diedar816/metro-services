import { Injectable, Logger, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Usuario } from "../entities/usuario.entity";
import { Ausentismo } from "../entities/ausentismo.entity";

@Injectable()
export class UsuariosService {
  private readonly logger = new Logger(UsuariosService.name);

  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @InjectRepository(Ausentismo)
    private readonly ausentismoRepository: Repository<Ausentismo>
  ) {}

  async searchByEmail(email: string) {
    const query = `
      SELECT NUM_DOCUMENTO, NOM_NOMBRES, NOM_PRI_APELLIDO, NOM_SEG_APELLIDO,
             COD_CARGO, NOM_CARGO, COD_DEP_UBICACION, NOM_DEP_UBICACION, NOM_CORREO
      FROM kctinter.datos_funcionario
      WHERE NOM_CORREO = :email AND COD_EST_PLANTA = 'A'
    `;

    const result = await this.usuarioRepository.query(query, [email]);

    if (result.length === 0) {
      throw new NotFoundException("No existe funcionario con ese correo");
    }

    return result[0];
  }

  async searchByDocument(numDocumento: string) {
    const query = `
      SELECT NUM_DOCUMENTO, NOM_NOMBRES, NOM_PRI_APELLIDO, NOM_SEG_APELLIDO,
             COD_CARGO, NOM_CARGO, COD_DEP_UBICACION, NOM_DEP_UBICACION
      FROM kctinter.datos_funcionario
      WHERE NUM_DOCUMENTO = :numDocumento AND COD_EST_PLANTA = 'A'
    `;

    const result = await this.usuarioRepository.query(query, [numDocumento]);

    if (result.length === 0) {
      throw new NotFoundException(
        "No existe funcionario con esa identificación"
      );
    }

    return result[0];
  }

  async searchByName(
    nombres: string,
    primerApellido: string,
    segundoApellido?: string
  ) {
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
    if (segundoApellido) parameters.push(`%${segundoApellido}%`);

    const result = await this.usuarioRepository.query(query, parameters);

    if (result.length === 0) {
      throw new NotFoundException(
        "No existe funcionario con esos criterios de búsqueda"
      );
    }

    return result;
  }

  async searchAbsense(numDocumento: string) {
    const query = `
      SELECT NUM_DOCUMENTO, COD_EST_PLANTA, NOM_EST_AUSENTISMO,
             COD_TIP_AUSENTISMO, NOM_TIP_AUSENTISMO,
             FEC_INI_AUSENTISMO, FEC_FIN_AUSENTISMO
      FROM kctinter.datos_funcionario
      WHERE NUM_DOCUMENTO = :numDocumento
    `;

    const result = await this.ausentismoRepository.query(query, [numDocumento]);

    if (result.length === 0) {
      throw new NotFoundException(
        "No existe funcionario con esa identificación"
      );
    }

    return result;
  }

  async searchFull(
    numDocumento?: string,
    nombres?: string,
    primerApellido?: string,
    segundoApellido?: string
  ) {
    if (numDocumento) {
      return this.searchByDocument(numDocumento);
    } else if (nombres && primerApellido) {
      return this.searchByName(nombres, primerApellido, segundoApellido);
    } else {
      throw new NotFoundException(
        "Debe proporcionar un documento o un nombre y apellido para la búsqueda"
      );
    }
  }

  async searchAusentismo(
    numDocumento: string,
    fechaInicio: string,
    fechaFinal: string
  ) {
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
}
