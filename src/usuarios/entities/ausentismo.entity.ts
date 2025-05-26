import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity({ name: "DATOS_AUSENTISMO", schema: process.env.DB_SCHEMA })
export class Ausentismo {
  @PrimaryColumn({ name: "NRO_CEDULA" })
  numDocumento: string;

  @Column({ name: "NRO_NOVEDAD" })
  numNovedad: string;
  @Column({ name: "FEC_INICIAL" })
  fechaInicial: Date;
  @Column({ name: "FEC_FINAL" })
  fechaFinal: Date;
  @Column({ name: "NOM_LICENCIA" })
  nomAusentismo: string;
  
  @Column({ name: "COD_LICENCIA" }) // Corregido de COD_LICE a COD_LICENCIA
  @Column({ name: "COD_SUB_GRUPO" })
  codSubGrupo: string;

  @Column({ name: "NOM_SUB_GRUPO" })
  nomSubGrupo: string;
  codLicencia: string; // Corregido de codLice a codLicencia
}
