import { Request, Response } from "express";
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
    const { username, password } = req.body;
    const credentialId = await validateCredencialService(username, password);

    if (!credentialId) {
        return res.status(401).json({ message: "Usuario o contraseña incorrectos" });
    }

    res.status(200).json({ message: "Login exitoso", credentialId });
};
