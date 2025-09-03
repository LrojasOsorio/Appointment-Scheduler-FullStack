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
exports.validateCredencialService = exports.createCredencialService = void 0;
const CredencialRepository_1 = __importDefault(require("../repositories/CredencialRepository"));
const createCredencialService = (credencialData) => __awaiter(void 0, void 0, void 0, function* () {
    const existing = yield CredencialRepository_1.default.findOne({
        where: { username: credencialData.username },
    });
    if (existing)
        throw new Error("El username ya está en uso");
    const newCredential = CredencialRepository_1.default.create({
        username: credencialData.username,
        password: credencialData.password,
    });
    return yield CredencialRepository_1.default.save(newCredential);
});
exports.createCredencialService = createCredencialService;
const validateCredencialService = (username, password) => __awaiter(void 0, void 0, void 0, function* () {
    const credential = yield CredencialRepository_1.default.findOne({
        where: { username },
    });
    if (!credential)
        return null;
    if (credential.password !== password)
        return null;
    return credential;
});
exports.validateCredencialService = validateCredencialService;
