"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.putTurnCancelController = exports.postTurnScheduleController = exports.getTurnIdController = exports.getTurnController = void 0;
const turnServices_1 = require("../services/turnServices");
// Obtener todos los turnos
const getTurnController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const turns = yield (0, turnServices_1.getAllTurnsService)();
        res.status(200).json({
            message: "Listado de todos los turnos",
            data: turns,
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Error al obtener turnos",
            error,
        });
    }
});
exports.getTurnController = getTurnController;
// Obtener un turno por ID
const getTurnIdController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const turn = yield (0, turnServices_1.getTurnoByIdService)(id);
        if (!turn) {
            return res.status(404).json({ message: "Turno no encontrado" });
        }
        res.status(200).json({
            message: "Detalle del turno",
            data: turn,
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Error al obtener turno",
            error,
        });
    }
});
exports.getTurnIdController = getTurnIdController;
// Crear un turno
const postTurnScheduleController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { date, time, userId } = req.body;
        const newTurn = yield (0, turnServices_1.createTurnService)(new Date(date), time, userId);
        res.status(201).json({
            message: "Turno agendado correctamente",
            data: newTurn,
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Error al agendar turno",
            error,
        });
    }
});
exports.postTurnScheduleController = postTurnScheduleController;
// Cancelar un turno
const putTurnCancelController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.body;
        const canceledTurn = yield (0, turnServices_1.cancelTurnService)(id);
        if (!canceledTurn) {
            return res.status(404).json({ message: "Turno no encontrado" });
        }
        res.status(200).json({
            message: "Turno cancelado correctamente",
            data: canceledTurn,
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Error al cancelar turno",
            error,
        });
    }
});
exports.putTurnCancelController = putTurnCancelController;
