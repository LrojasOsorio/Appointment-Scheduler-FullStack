import { Request, Response } from "express";

export const getUserController = (req: Request, res: Response) => {
    res.status(200).json({
        message: "Obtener el listado de todos los usuarios",
        data: []
    })
}

export const getUserIdController = (req: Request, res: Response) => {
    res.status(200).json({
        message: "Obtener el detalle de un usuario específico",
        data: {}
    })
}

export const postUserRegister = (req: Request, res: Response) => {
    res.status(200).json({
        message: "Registro de un nuevo usuario",
        data: req.body        
    })
}

export const postUserLogin = (req: Request, res: Response) => {
    res.status(200).json({
        message: "Login del usuario a la aplicación",
        data: req.body 
    })
}
