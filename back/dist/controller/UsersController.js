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
exports.postUserLogin = exports.postUserRegister = exports.getUserIdController = exports.getUserController = void 0;
const UserRepository_1 = __importDefault(require("../repositories/UserRepository"));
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
    try {
        const { username, password } = req.body;
        // Validar credenciales
        const credential = yield (0, credencialServices_1.validateCredencialService)(username, password);
        if (!credential) {
            return res.status(401).json({ message: "Usuario o contraseña incorrectos" });
        }
        // Buscar el usuario asociado a esa credencial
        const user = yield UserRepository_1.default.findOne({
            where: { credential: { id: credential.id } },
            relations: ["credential"],
        });
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        // Responder con el formato esperado
        res.status(200).json({
            login: true,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                birthdate: user.birthdate,
                nDni: user.nDni,
            },
        });
    }
    catch (error) {
        res.status(500).json({ message: "Error en login", error });
    }
});
exports.postUserLogin = postUserLogin;
