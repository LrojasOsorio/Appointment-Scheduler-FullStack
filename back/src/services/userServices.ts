import { AppDataSource } from "../config/data-source";
import { User } from "../entities/userEntities";
import { CreateUserDto } from "../DTO/usersDto";
import { createCredencialService } from "./credencialServices";

const userRepository = AppDataSource.getRepository(User);

export const getAllUserService = async (): Promise<User[]> => {
  return await userRepository.find({ relations: ["turnos", "credential"] });
};

export const getUserByIDService = async (id: number): Promise<User | null> => {
  return await userRepository.findOne({
    where: { id },
    relations: ["turnos", "credential"],
  });
};

export const createUserService = async (
  dto: CreateUserDto & { username: string; password: string }
): Promise<User> => {

  // Crear la credencial primero
  const credential = await createCredencialService({
    username: dto.username,
    password: dto.password,
  });

  // Crear usuario asociado
  const newUser = userRepository.create({
    name: dto.name,
    email: dto.email,
    birthdate: dto.birthdate,
    nDni: dto.nDni,
    credential: credential, // <-- aquí se pasa el objeto Credencial
  });

  return await userRepository.save(newUser);
};

