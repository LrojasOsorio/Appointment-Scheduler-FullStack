// turnControllers.ts
import { Request, Response } from "express";
import {getAllTurnsService, getTurnoByIdService, createTurnService, cancelTurnService} from "../services/turnServices"

// Obtener todos los turnos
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

// Obtener un turno por ID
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

// Crear un turno
export const postTurnScheduleController = async (req: Request, res: Response) => {
  try {
    const { date, time, userId } = req.body;

    const newTurn = await createTurnService(new Date(date), time, userId);

    res.status(201).json({
      message: "Turno agendado correctamente",
      data: newTurn,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al agendar turno",
      error,
    });
  }
};

// Cancelar un turno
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
