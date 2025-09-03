import { AppDataSource } from "../config/data-source";
import { Turno } from "../entities/turnEntities";

const TurnoRepository = AppDataSource.getRepository(Turno)

export default TurnoRepository