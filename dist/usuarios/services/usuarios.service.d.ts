import { Repository } from 'typeorm';
import { Usuario } from '../entities/usuario.entity';
export declare class UsuariosService {
    private readonly usuarioRepository;
    private readonly logger;
    constructor(usuarioRepository: Repository<Usuario>);
    searchByEmail(email: string): Promise<any>;
    searchByDocument(numDocumento: string): Promise<any>;
    searchByName(nombres: string, primerApellido: string, segundoApellido?: string): Promise<any>;
    searchAbsense(numDocumento: string): Promise<any>;
    searchFull(numDocumento?: string, nombres?: string, primerApellido?: string, segundoApellido?: string): Promise<any>;
}
