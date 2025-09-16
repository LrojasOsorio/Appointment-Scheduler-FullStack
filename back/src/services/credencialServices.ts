import { AppDataSource } from "../config/data-source";
import CredencialRepository from "../repositories/CredencialRepository";
import { Credencial } from "../entities/credentialEntities";
import { CreateCredentialDto } from "../DTO/credencialDto";

export const createCredencialService = async (
  credencialData: CreateCredentialDto
): Promise<Credencial> => {
 
  const existing = await CredencialRepository.findOne({
    where: { username: credencialData.username },
  });
  console.log("🔍 Buscando username:", credencialData.username, "→ encontrado:", existing);

  if (existing) throw new Error("El username ya está en uso");

 
  const newCredential = CredencialRepository.create({
    username: credencialData.username,
    password: credencialData.password,
  });

  return await CredencialRepository.save(newCredential);
};

export const validateCredencialService = async (
  username: string,
  password: string
): Promise<Credencial | null> => {
  const credential = await CredencialRepository.findOne({
    where: { username },
  });

  if (!credential) return null;
  if (credential.password !== password) return null;

  return credential;
};

