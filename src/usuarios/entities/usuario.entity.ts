import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity({ name: 'DATOS_FUNCIONARIO', schema: process.env.DB_SCHEMA })
export class Usuario {
  @PrimaryColumn({ name: 'NUM_DOCUMENTO' })
  numDocumento: string;

  @Column({ name: 'NOM_NOMBRES' })
  nombre: string;

  @Column({ name: 'NOM_PRI_APELLIDO' })
  primerApellido: string;

  @Column({ name: 'NOM_SEG_APELLIDO' })
  segundoApellido: string;

  @Column({ name: 'COD_SEC_UBICACION' })
  codSecUbicacion: string;

  @Column({ name: 'NOM_CORREO' })
  nomCorreo: string;
}
