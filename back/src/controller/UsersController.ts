import { Request, Response } from "express";
import UserRepository from "../repositories/UserRepository";
import { getAllUserService, getUserByIDService, createUserService } from "../services/userServices";
import { validateCredencialService } from "../services/credencialServices";

export const getUserController = async (req: Request, res: Response) => {
    const users = await getAllUserService(); 
    res.status(200).json({
        message: "Obtener el listado de todos los usuarios",
        data: users
    });
};

export const getUserIdController = async (req: Request, res: Response) => {
    const id = Number(req.params.id); 
    const user = await getUserByIDService(id);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    res.status(200).json({
        message: "Obtener el detalle de un usuario específico",
        data: user
    });
};

export const postUserRegister = async (req: Request, res: Response) => {
    try {
        const { name, email, username, password, birthdate, nDni } = req.body;

        const newUser = await createUserService({ 
            name, 
            email, 
            username, 
            password, 
            birthdate, 
            nDni 
        });

        res.status(201).json({
            message: "Usuario registrado correctamente",
            data: newUser
        });

    } catch (error: any) {
        res.status(400).json({
            message: error.message || "Error al registrar usuario"
        });
    }
};

export const postUserLogin = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;


    const credential = await validateCredencialService(username, password);
    if (!credential) {
      return res.status(401).json({ message: "Usuario o contraseña incorrectos" });
    }

  
    const user = await UserRepository.findOne({
      where: { credential: { id: credential.id } },
      relations: ["credential"],
    });

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.status(200).json({
      login: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        birthdate: user.birthdate,
        nDni: user.nDni,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Error en login", error });
  }
};
