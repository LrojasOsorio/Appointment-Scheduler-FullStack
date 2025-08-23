"use strict";
// GET /appointments => Obtener el listado de todos los turnos de todos los usuarios.
// GET /appointments/:id => Obtener el detalle de un turno específico.
// POST /appointments/schedule => Agendar un nuevo turno.
// PUT /appointments/cancel => Cambiar el estatus de un turno a “cancelled”.
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tournController_1 = require("../controller/tournController");
const turnsRouter = (0, express_1.Router)();
turnsRouter.get("/appointments", tournController_1.getTurnController);
turnsRouter.get("/appointments/:id", tournController_1.getTurnIdController);
turnsRouter.post("/appointments/schedule", tournController_1.postTurnScheduleController);
turnsRouter.put("/appointments/cancel", tournController_1.putTurnCancelController);
exports.default = turnsRouter;
