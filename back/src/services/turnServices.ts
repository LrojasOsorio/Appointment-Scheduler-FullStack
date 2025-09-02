import { AppDataSource } from "../config/data-source";
import { Turno } from "../entities/turnEntities";
import { User } from "../entities/userEntities";
import { Status } from "../interfaces/turnsInterfaces";


const turnRepository = AppDataSource.getRepository(Turno);
const userRepository = AppDataSource.getRepository(User);

export const getAllTurnsService = async (): Promise<Turno[]> => {
  
  return await turnRepository.find({ relations: ["user"] });
};

export const getTurnoByIdService = async (id: number): Promise<Turno | null> => {
  
  return await turnRepository.findOne({
    where: { id },
    relations: ["user"],
  });
};

export const createTurnService = async (
  date: Date,
  time: string,
  userId: number
): Promise<Turno> => {
  
  const user = await userRepository.findOneBy({ id: userId });
  if (!user) {
    throw new Error("Usuario no encontrado");
  }

 
  const newTurno = turnRepository.create({
    date,
    time,
    user: user,
    status: Status.active,
  });

  return await turnRepository.save(newTurno);
};

export const cancelTurnService = async (turnoId: number): Promise<Turno | null> => {
  const turno = await turnRepository.findOneBy({ id: turnoId });
  if (!turno) return null;

  turno.status = Status.cancelled;

  return await turnRepository.save(turno);
};
