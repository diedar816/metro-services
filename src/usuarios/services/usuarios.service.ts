import { Injectable, Logger, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Usuario } from "../entities/usuario.entity";
import { Ausentismo } from "../entities/ausentismo.entity";
import { Monitor } from "src/common/decorators/monitor.decorator";

@Injectable()
export class UsuariosService {
  private readonly logger = new Logger(UsuariosService.name);

  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @InjectRepository(Ausentismo)
    private readonly ausentismoRepository: Repository<Ausentismo>
  ) {}

  @Monitor()
  async searchByEmail(email: string) {
    if (!email) {
      throw new NotFoundException("El correo electrónico es requerido");
    }

    try {
      const sql = `SELECT COD_TIP_DOCUMENTO, NOM_TIP_DOCUMENTO, NUM_DOCUMENTO,
                   NOM_NOMBRES,  NOM_PRI_APELLIDO, NOM_SEG_APELLIDO,
                   COD_CARGO, NOM_CARGO, COD_DEP_UBICACION, NOM_DEP_UBICACION, NOM_CORREO
                   FROM kctinter.datos_funcionario
                   WHERE NOM_CORREO = :email AND COD_EST_PLANTA = 'A'
                   `;

      const result = await this.usuarioRepository.query(sql, [email]);

      if (result.length === 0) {
        throw new NotFoundException("No existe funcionario con ese correo");
      }

      return result[0];
    } catch (error) {
      this.logger.error(`Error al buscar por email: ${error.message}`);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException("Error al consultar funcionario por correo");
    }
  }

  @Monitor()
  async searchByDocument(numDocumento: string) {
    if (!numDocumento) {
      throw new NotFoundException("El número de documento es requerido");
    }

    try {
      const query = `
        SELECT f.NUM_DOCUMENTO, f.NOM_NOMBRES, f.NOM_PRI_APELLIDO, f.NOM_SEG_APELLIDO, 
               f.COD_CARGO, f.NOM_CARGO, f.COD_DEP_UBICACION, f.NOM_DEP_UBICACION,f.NOM_CORREO, f.NOM_EST_PLANTA,f.COD_SEC_PLANTA, f.NOM_SEC_PLANTA, 
               f.COD_SEC_UBICACION, f.NOM_SEC_UBICACION, s.NOM_REGI, s.COD_REGI 
        FROM kctinter.datos_funcionario f
        LEFT JOIN kctinter.datos_seccionales s ON f.COD_SEC_UBICACION = s.COD_SECC
        WHERE f.NUM_DOCUMENTO = :1 AND f.COD_EST_PLANTA = 'A'
      `;

      const result = await this.usuarioRepository.query(query, [numDocumento]);

      if (result.length === 0) {
        throw new NotFoundException("No existe funcionario con esa identificación");
      }

      return result[0];
    } catch (error) {
      this.logger.error(`Error al buscar por documento: ${error.message}`);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException("Error al consultar funcionario por documento");
    }
  }

  @Monitor()
  async searchByName(nombres: string, primerApellido: string, segundoApellido?: string) {
    if (!nombres || !primerApellido) {
      throw new NotFoundException("El nombre y primer apellido son requeridos");
    }

    try {
      const query = `
        SELECT f.NUM_DOCUMENTO, f.NOM_NOMBRES, f.NOM_PRI_APELLIDO, f.NOM_SEG_APELLIDO,
               f.COD_CARGO, f.NOM_CARGO, f.COD_DEP_UBICACION, f.NOM_DEP_UBICACION,  f.NOM_CORREO, f.NOM_EST_PLANTA,f.COD_SEC_PLANTA, f.NOM_SEC_PLANTA,
               f.COD_SEC_UBICACION, f.NOM_SEC_UBICACION, s.NOM_REGI, s.COD_REGI
        FROM kctinter.datos_funcionario f
        LEFT JOIN kctinter.datos_seccionales s ON f.COD_SEC_UBICACION = s.COD_SECC
        WHERE LOWER(f.NOM_NOMBRES) LIKE LOWER(:nombres)
        AND LOWER(f.NOM_PRI_APELLIDO) LIKE LOWER(:primerApellido)
        ${segundoApellido ? `AND LOWER(f.NOM_SEG_APELLIDO) LIKE LOWER(:segundoApellido)` : ""}
        AND f.COD_EST_PLANTA = 'A'
      `;

      const parameters = [`%${nombres}%`, `%${primerApellido}%`];
      if (segundoApellido) parameters.push(`%${segundoApellido}%`);

      const result = await this.usuarioRepository.query(query, parameters);

      if (result.length === 0) {
        throw new NotFoundException("No existe funcionario con esos criterios de búsqueda");
      }

      return result[0]; 
    } catch (error) {
      this.logger.error(`Error al buscar por nombre: ${error.message}`);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException("Error al consultar funcionario por nombre");
    }
  }

  @Monitor()
  async searchAbsense(numDocumento: string) {
    if (!numDocumento) {
      throw new NotFoundException("El número de documento es requerido");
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
        throw new NotFoundException("No existe funcionario con esa identificación");
      }

      return result;
    } catch (error) {
      this.logger.error(`Error al buscar ausentismo: ${error.message}`);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException("Error al consultar ausentismo");
    }
  }

  @Monitor()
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

  @Monitor()
  async searchAusentismo(
    numDocumento: string,
    fechaInicio: string,
    fechaFinal: string
  ) {
    if (!numDocumento || !fechaInicio || !fechaFinal) {
      throw new NotFoundException(
        "Debe proporcionar el número de documento y el rango de fechas"
      );
    }

    // Validate date format (DD/MM/YYYY)
    const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    if (!dateRegex.test(fechaInicio) || !dateRegex.test(fechaFinal)) {
      throw new NotFoundException(
        "El formato de fecha debe ser DD/MM/YYYY"
      );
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
      const result: any[] = await this.ausentismoRepository.query(query, [
        numDocumento,
        fechaInicio,
        fechaFinal,
      ]);

      if (result.length === 0) {
        throw new NotFoundException(
          "No se encontraron registros de ausentismo para el rango de fechas especificado"
        );
      }

      // Formatear las fechas a DD/MM/YYYY Jeisson
      const formattedResult = result.map(item => {
        const formatDate = (dateString: string | null): string | null => {
          if (!dateString) return null;
          const date = new Date(dateString);
          const day = String(date.getDate()).padStart(2, '0');
          const month = String(date.getMonth() + 1).padStart(2, '0'); // Los meses son 0-indexados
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
    } catch (error) {
      this.logger.error(`Error al buscar ausentismo: ${error.message}`);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException(
        "Error al consultar los registros de ausentismo"
      );
    }
  }
}
