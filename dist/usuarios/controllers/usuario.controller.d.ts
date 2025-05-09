import { UsuariosService } from "../services/usuarios.service";
export declare class UsuariosController {
    private readonly usuariosService;
    constructor(usuariosService: UsuariosService);
    searchByEmail(email: string): Promise<any>;
    searchByDocument(numDocumento: string): Promise<any>;
    searchByName(nombres: string, primerApellido: string, segundoApellido?: string): Promise<any>;
    searchFull(numDocumento?: string, nombres?: string, primerApellido?: string, segundoApellido?: string): Promise<any>;
    searchAusentismo(numDocumento: string, fechaInicio: string, fechaFinal: string): Promise<any[]>;
}
