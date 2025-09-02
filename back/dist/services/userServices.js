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
exports.createUserService = exports.getUserByIDService = exports.getAllUserService = void 0;
const data_source_1 = require("../config/data-source");
const userEntities_1 = require("../entities/userEntities");
const credencialServices_1 = require("./credencialServices");
const userRepository = data_source_1.AppDataSource.getRepository(userEntities_1.User);
const getAllUserService = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.find({ relations: ["turnos", "credential"] });
});
exports.getAllUserService = getAllUserService;
const getUserByIDService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.findOne({
        where: { id },
        relations: ["turnos", "credential"],
    });
});
exports.getUserByIDService = getUserByIDService;
const createUserService = (dto) => __awaiter(void 0, void 0, void 0, function* () {
    // Crear la credencial primero
    const credential = yield (0, credencialServices_1.createCredencialService)({
        username: dto.username,
        password: dto.password,
    });
    // Crear usuario asociado
    const newUser = userRepository.create({
        name: dto.name,
        email: dto.email,
        birthdate: dto.birthdate,
        nDni: dto.nDni,
        credential: credential, // <-- aquí se pasa el objeto Credencial
    });
    return yield userRepository.save(newUser);
});
exports.createUserService = createUserService;
