"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.putTurnCancelController = exports.postTurnScheduleController = exports.getTurnIdController = exports.getTurnController = void 0;
const getTurnController = (req, res) => {
    res.status(200).json({
        message: "Obtener el listado de todos los turnos de todos los usuarios",
        data: []
    });
};
exports.getTurnController = getTurnController;
const getTurnIdController = (req, res) => {
    res.status(200).json({
        message: "Obtener el detalle de un turno específico",
        data: []
    });
};
exports.getTurnIdController = getTurnIdController;
const postTurnScheduleController = (req, res) => {
    res.status(200).json({
        message: "Agendar un nuevo turno",
        data: []
    });
};
exports.postTurnScheduleController = postTurnScheduleController;
const putTurnCancelController = (req, res) => {
    res.status(200).json({
        message: "Cambiar el estatus de un turno a “cancelled”",
        data: []
    });
};
exports.putTurnCancelController = putTurnCancelController;
