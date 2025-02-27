import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity({ name: 'DATOS_SECCIONALES', schema: process.env.DB_SCHEMA })
export class Seccional {
  @PrimaryColumn({ name: 'COD_SECC' })
  codSecc: string;

  @Column({ name: 'COD_REGI' })
  codRegi: string;

  @Column({ name: 'NOM_REGI' })
  nomRegi: string;
}
