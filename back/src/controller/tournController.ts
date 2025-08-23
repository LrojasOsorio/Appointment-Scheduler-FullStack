import { Request, Response } from "express"

export const getTurnController = (req: Request, res: Response) => {
    res.status(200).json({
        message: "Obtener el listado de todos los turnos de todos los usuarios",
        data: []
    })
}

export const getTurnIdController = (req: Request, res: Response) => {
    res.status(200).json({
        message: "Obtener el detalle de un turno específico",
        data: []
    })
}

export const postTurnScheduleController = (req: Request, res: Response) => {
    res.status(200).json({
        message: "Agendar un nuevo turno",
        data: []
    })
}

export const putTurnCancelController = (req: Request, res: Response) => {
    res.status(200).json({
        message: "Cambiar el estatus de un turno a “cancelled”",
        data: []
    })
}