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
exports.postUserLogin = exports.postUserRegister = exports.getUserIdController = exports.getUserController = void 0;
const userServices_1 = require("../services/userServices");
const credencialServices_1 = require("../services/credencialServices");
const getUserController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const users = yield (0, userServices_1.getAllUserService)();
    res.status(200).json({
        message: "Obtener el listado de todos los usuarios",
        data: users
    });
});
exports.getUserController = getUserController;
const getUserIdController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = Number(req.params.id);
    const user = yield (0, userServices_1.getUserByIDService)(id);
    if (!user)
        return res.status(404).json({ message: "Usuario no encontrado" });
    res.status(200).json({
        message: "Obtener el detalle de un usuario específico",
        data: user
    });
});
exports.getUserIdController = getUserIdController;
const postUserRegister = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, username, password, birthdate, nDni } = req.body;
        const newUser = yield (0, userServices_1.createUserService)({
            name,
            email,
            username,
            password,
            birthdate,
            nDni
        });
        res.status(201).json({
            message: "Usuario registrado correctamente",
            data: newUser
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message || "Error al registrar usuario"
        });
    }
});
exports.postUserRegister = postUserRegister;
const postUserLogin = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { username, password } = req.body;
    const credentialId = yield (0, credencialServices_1.validateCredencialService)(username, password);
    if (!credentialId) {
        return res.status(401).json({ message: "Usuario o contraseña incorrectos" });
    }
    res.status(200).json({ message: "Login exitoso", credentialId });
});
exports.postUserLogin = postUserLogin;
