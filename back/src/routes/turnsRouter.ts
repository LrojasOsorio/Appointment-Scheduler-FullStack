// GET /appointments => Obtener el listado de todos los turnos de todos los usuarios.
// GET /appointments/:id => Obtener el detalle de un turno específico.
// POST /appointments/schedule => Agendar un nuevo turno.
// PUT /appointments/cancel => Cambiar el estatus de un turno a “cancelled”.

import { Request, Response, Router } from "express";
import { getTurnController, getTurnIdController, postTurnScheduleController, putTurnCancelController } from "../controller/tournController";

const turnsRouter = Router(); 
turnsRouter.get("/appointments", getTurnController)

turnsRouter.get("/appointments/:id", getTurnIdController)

turnsRouter.post("/appointments/schedule", postTurnScheduleController)

turnsRouter.put("/appointments/cancel", putTurnCancelController)
export default turnsRouter; 