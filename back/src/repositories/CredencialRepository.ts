import { AppDataSource } from "../config/data-source";
import { Credencial } from "../entities/credentialEntities";

const CredencialRepository = AppDataSource.getRepository(Credencial)

export default CredencialRepository