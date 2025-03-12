import { UsuariosService } from '../services/usuarios.service';
import { InfoUsuariosDto } from '../dto/info-usuarios.dto';
export declare class LdapController {
    private readonly usuariosService;
    constructor(usuariosService: UsuariosService);
    searchFull(numDocumento?: string, nombres?: string, primerApellido?: string, segundoApellido?: string): Promise<InfoUsuariosDto>;
}
