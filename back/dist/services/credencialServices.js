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
exports.validateCredencialService = exports.createCredencialService = void 0;
const data_source_1 = require("../config/data-source");
const credentialEntities_1 = require("../entities/credentialEntities");
const credentialRepository = data_source_1.AppDataSource.getRepository(credentialEntities_1.Credencial);
const createCredencialService = (credencialData) => __awaiter(void 0, void 0, void 0, function* () {
    // Verificar si ya existe el username en la base de datos
    const existing = yield credentialRepository.findOne({
        where: { username: credencialData.username },
    });
    if (existing)
        throw new Error("El username ya está en uso");
    // Crear y guardar la credencial en DB
    const newCredential = credentialRepository.create({
        username: credencialData.username,
        password: credencialData.password,
    });
    return yield credentialRepository.save(newCredential);
});
exports.createCredencialService = createCredencialService;
const validateCredencialService = (username, password) => __awaiter(void 0, void 0, void 0, function* () {
    const credential = yield credentialRepository.findOne({
        where: { username },
    });
    if (!credential)
        return null;
    if (credential.password !== password)
        return null;
    return credential;
});
exports.validateCredencialService = validateCredencialService;
