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
exports.cancelTurnService = exports.createTurnService = exports.getTurnoByIdService = exports.getAllTurnsService = void 0;
const data_source_1 = require("../config/data-source");
const turnEntities_1 = require("../entities/turnEntities");
const userEntities_1 = require("../entities/userEntities");
const turnsInterfaces_1 = require("../interfaces/turnsInterfaces");
const turnRepository = data_source_1.AppDataSource.getRepository(turnEntities_1.Turno);
const userRepository = data_source_1.AppDataSource.getRepository(userEntities_1.User);
const getAllTurnsService = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield turnRepository.find({ relations: ["user"] });
});
exports.getAllTurnsService = getAllTurnsService;
const getTurnoByIdService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield turnRepository.findOne({
        where: { id },
        relations: ["user"],
    });
});
exports.getTurnoByIdService = getTurnoByIdService;
const createTurnService = (date, time, userId) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield userRepository.findOneBy({ id: userId });
    if (!user) {
        throw new Error("Usuario no encontrado");
    }
    const newTurno = turnRepository.create({
        date,
        time,
        user: user,
        status: turnsInterfaces_1.Status.active,
    });
    return yield turnRepository.save(newTurno);
});
exports.createTurnService = createTurnService;
const cancelTurnService = (turnoId) => __awaiter(void 0, void 0, void 0, function* () {
    const turno = yield turnRepository.findOneBy({ id: turnoId });
    if (!turno)
        return null;
    turno.status = turnsInterfaces_1.Status.cancelled;
    return yield turnRepository.save(turno);
});
exports.cancelTurnService = cancelTurnService;
