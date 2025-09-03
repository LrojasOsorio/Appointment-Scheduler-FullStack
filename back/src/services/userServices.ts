import { AppDataSource } from "../config/data-source";
import UserRepository from "../repositories/UserRepository";
import { User } from "../entities/userEntities";
import { CreateUserDto } from "../DTO/usersDto";
import { createCredencialService } from "./credencialServices";

export const getAllUserService = async (): Promise<User[]> => {
  return await UserRepository.find({ relations: ["turnos", "credential"] });
};

export const getUserByIDService = async (id: number): Promise<User | null> => {
  return await UserRepository.findOne({
    where: { id },
    relations: ["turnos", "credential"],
  });
};

export const createUserService = async (
  dto: CreateUserDto & { username: string; password: string }
): Promise<User> => {
  const credential = await createCredencialService({
    username: dto.username,
    password: dto.password,
  });

  const newUser = UserRepository.create({
    name: dto.name,
    email: dto.email,
    birthdate: dto.birthdate,
    nDni: dto.nDni,
    credential: credential,
  });

  return await UserRepository.save(newUser);
};