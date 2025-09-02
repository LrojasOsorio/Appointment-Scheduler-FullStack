import { AppDataSource } from "../config/data-source";
import { Credencial } from "../entities/credentialEntities";
import { CreateCredentialDto } from "../DTO/credencialDto";

const credentialRepository = AppDataSource.getRepository(Credencial);

export const createCredencialService = async (
  credencialData: CreateCredentialDto
): Promise<Credencial> => {

  // Verificar si ya existe el username en la base de datos
  const existing = await credentialRepository.findOne({
    where: { username: credencialData.username },
  });
  if (existing) throw new Error("El username ya está en uso");

  // Crear y guardar la credencial en DB
  const newCredential = credentialRepository.create({
    username: credencialData.username,
    password: credencialData.password,
  });

  return await credentialRepository.save(newCredential);
};

export const validateCredencialService = async (
  username: string,
  password: string
): Promise<Credencial | null> => {
  const credential = await credentialRepository.findOne({
    where: { username },
  });

  if (!credential) return null;
  if (credential.password !== password) return null;

  return credential;
};



