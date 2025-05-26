import { UsuariosService } from "../services/usuarios.service";
export declare class AusentismoController {
    private readonly usuariosService;
    constructor(usuariosService: UsuariosService);
    searchAusentismo(numDocumento: string, fechaInicio: string, fechaFinal: string): Promise<any[]>;
}
