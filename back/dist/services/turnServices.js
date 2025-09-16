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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelTurnService = exports.createTurnService = exports.getTurnoByIdService = exports.getAllTurnsService = void 0;
const TurnoRepository_1 = __importDefault(require("../repositories/TurnoRepository"));
const UserRepository_1 = __importDefault(require("../repositories/UserRepository"));
const turnsInterfaces_1 = require("../interfaces/turnsInterfaces");
const getAllTurnsService = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield TurnoRepository_1.default.find({ relations: ["user"] });
});
exports.getAllTurnsService = getAllTurnsService;
const getTurnoByIdService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield TurnoRepository_1.default.findOne({
        where: { id },
        relations: ["user"],
    });
});
exports.getTurnoByIdService = getTurnoByIdService;
const createTurnService = (date, time, userId) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield UserRepository_1.default.findOneBy({ id: userId });
    if (!user) {
        throw new Error("Usuario no encontrado");
    }
    const parsedDate = new Date(date);
    const dayOfWeek = parsedDate.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        throw new Error("No se pueden agendar turnos sábados ni domingos");
    }
    const normalizedTime = time.replace(/-/g, ":");
    const timeParts = normalizedTime.split(":");
    if (timeParts.length < 2) {
        throw new Error("El formato de la hora debe ser HH:MM:SS");
    }
    const hours = Number(timeParts[0]);
    if (isNaN(hours) || hours < 10 || hours >= 20) {
        throw new Error("El horario permitido es de 10:00 a 20:00");
    }
    const newTurno = TurnoRepository_1.default.create({
        date: parsedDate,
        time: normalizedTime,
        user,
        status: turnsInterfaces_1.Status.active,
    });
    return yield TurnoRepository_1.default.save(newTurno);
});
exports.createTurnService = createTurnService;
const cancelTurnService = (turnoId) => __awaiter(void 0, void 0, void 0, function* () {
    const turno = yield TurnoRepository_1.default.findOneBy({ id: turnoId });
    if (!turno)
        return null;
    turno.status = turnsInterfaces_1.Status.cancelled;
    return yield TurnoRepository_1.default.save(turno);
});
exports.cancelTurnService = cancelTurnService;
