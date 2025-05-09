import { UsuariosService } from "../services/usuarios.service";
import { InfoUsuariosDto } from "../dto/info-usuarios.dto";
export declare class ViaticosController {
    private readonly usuariosService;
    constructor(usuariosService: UsuariosService);
    searchFull(numDocumento?: string, nombres?: string, primerApellido?: string, segundoApellido?: string): Promise<Partial<InfoUsuariosDto>>;
    searchAusentismo(numDocumento: string, fechaInicio: string, fechaFinal: string): Promise<any[]>;
}
