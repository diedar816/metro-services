import { UsuariosService } from "../services/usuarios.service";
export declare class ViaticosController {
    private readonly usuariosService;
    constructor(usuariosService: UsuariosService);
    searchFull(numDocumento?: string, nombres?: string, primerApellido?: string): Promise<any>;
    searchAusentismo(numDocumento: string, fechaInicio: string, fechaFinal: string): Promise<any>;
}
