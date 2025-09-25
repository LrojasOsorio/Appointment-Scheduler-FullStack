import { AppDataSource } from "../config/data-source";
import TurnoRepository from "../repositories/TurnoRepository";
import UserRepository from "../repositories/UserRepository";
import { Turno } from "../entities/turnEntities";
import { User } from "../entities/userEntities";
import { Status } from "../interfaces/turnsInterfaces";


export const getAllTurnsService = async (): Promise<Turno[]> => {
  return await TurnoRepository.find({ relations: ["user"] });
};


export const getTurnoByIdService = async (id: number): Promise<Turno | null> => {
  return await TurnoRepository.findOne({
    where: { id },
    relations: ["user"],
  });
};


export const createTurnService = async (
  date: Date,
  time: string,
  userId: number
): Promise<Turno> => {
 
  const user = await UserRepository.findOneBy({ id: userId });
  if (!user) {
    throw new Error("Usuario no encontrado");
  }

  
  const parsedDate = new Date(date);
  const dayOfWeek = parsedDate.getUTCDay(); 
  if (dayOfWeek === 0 || dayOfWeek === 6) {
  throw new Error("Solo puedes agendar turnos de lunes a viernes de 10:00 a 20:00");
}

  
  const normalizedTime = time.replace(/-/g, ":");

  
  const timeParts = normalizedTime.split(":");
  if (timeParts.length < 2) {
    throw new Error("El formato de la hora debe ser HH:MM:SS");
  }

  const hours = Number(timeParts[0]);
  if (isNaN(hours) || hours < 10 || hours >= 20) {
    throw new Error("El horario permitido es de 10:00 a 20:00");
  }

  
  const newTurno = TurnoRepository.create({
    date: parsedDate,
    time: normalizedTime,
    user,
    status: Status.active,
  });

  return await TurnoRepository.save(newTurno);
};



export const cancelTurnService = async (turnoId: number): Promise<Turno | null> => {
  const turno = await TurnoRepository.findOneBy({ id: turnoId });
  if (!turno) return null;

  turno.status = Status.cancelled;
  return await TurnoRepository.save(turno);
};