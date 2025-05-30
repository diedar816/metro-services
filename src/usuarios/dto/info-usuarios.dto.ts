import { ApiProperty } from '@nestjs/swagger';

export class InfoUsuariosDto {
  @ApiProperty({ example: '1018444032423' })
  NUM_DOCUMENTO: string;

  @ApiProperty({ example: 'JUAN CARLOS' })
  NOM_NOMBRES: string;

  @ApiProperty({ example: 'PEREZ' })
  NOM_PRI_APELLIDO: string;

  @ApiProperty({ example: 'GARCIA', required: false, nullable: true })
  NOM_SEG_APELLIDO: string;

  @ApiProperty({ example: '491001' })
  COD_CARGO: string;

  @ApiProperty({ example: 'TECNICO I' })
  NOM_CARGO: string;

  @ApiProperty({ example: '914' })
  COD_DEP_UBICACION: string;

  @ApiProperty({ example: 'SUBDIRECCIÓN DE TICS' })
  NOM_DEP_UBICACION: string;

  @ApiProperty({ example: '01' })
  COD_SEC_UBICACION: string;

  @ApiProperty({ example: 'MEDELLIN' })
  NOM_SEC_UBICACION: string;

  @ApiProperty({ example: 'ANTIOQUIA' })
  NOM_REGI: string;

  @ApiProperty({ example: '1' })
  COD_REGI: string;

  @ApiProperty({ example: '1' })
  COD_SEC_PLANTA: string;   
  
  @ApiProperty({ example: '1' })
  NOM_SEC_PLANTA: string;

  
  @ApiProperty({ example: 'ACTIVO' })
  NOM_EST_PLANTA: string;
  

  @ApiProperty({ example: 'usuario@ejemplo.com' })
  NOM_CORREO: string;
  
}