import { UsuariosService } from "../services/usuarios.service";
export declare class SateliteController {
    private readonly usuariosService;
    constructor(usuariosService: UsuariosService);
    searchFull(numDocumento?: string, nombres?: string, primerApellido?: string): Promise<any>;
}
