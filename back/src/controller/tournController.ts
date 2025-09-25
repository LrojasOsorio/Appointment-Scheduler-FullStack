import { Request, Response } from "express";
import { getAllTurnsService, getTurnoByIdService, createTurnService, cancelTurnService } from "../services/turnServices"

export const getTurnController = async (req: Request, res: Response) => {
  try {
    const turns = await getAllTurnsService();
    res.status(200).json({
      message: "Listado de todos los turnos",
      data: turns,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al obtener turnos",
      error,
    });
  }
};


export const getTurnIdController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const turn = await getTurnoByIdService(id);

    if (!turn) {
      return res.status(404).json({ message: "Turno no encontrado" });
    }

    res.status(200).json({
      message: "Detalle del turno",
      data: turn,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al obtener turno",
      error,
    });
  }
};

export const postTurnScheduleController = async (req: Request, res: Response) => {
  try {
    const { date, time, userId } = req.body;

    const [year, month, day] = date.split("-").map(Number);
    const [hours, minutes] = time.split(":").map(Number);

    const parsedDate = new Date(year, month - 1, day, hours, minutes);

    const newTurn = await createTurnService(parsedDate, time, userId);

    res.status(201).json({
      message: "Turno agendado correctamente",
      data: newTurn,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "El horario permitido es de lunes a viernes de 10:00 a 20:00",
      error: error.message || error,
    });
  }
};



export const putTurnCancelController = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    const canceledTurn = await cancelTurnService(id);

    if (!canceledTurn) {
      return res.status(404).json({ message: "Turno no encontrado" });
    }

    res.status(200).json({
      message: "Turno cancelado correctamente",
      data: canceledTurn,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al cancelar turno",
      error,
    });
  }
};
