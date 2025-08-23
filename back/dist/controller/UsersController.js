"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postUserLogin = exports.postUserRegister = exports.getUserIdController = exports.getUserController = void 0;
const getUserController = (req, res) => {
    res.status(200).json({
        message: "Obtener el listado de todos los usuarios",
        data: []
    });
};
exports.getUserController = getUserController;
const getUserIdController = (req, res) => {
    res.status(200).json({
        message: "Obtener el detalle de un usuario específico",
        data: {}
    });
};
exports.getUserIdController = getUserIdController;
const postUserRegister = (req, res) => {
    res.status(200).json({
        message: "Registro de un nuevo usuario",
        data: req.body
    });
};
exports.postUserRegister = postUserRegister;
const postUserLogin = (req, res) => {
    res.status(200).json({
        message: "Login del usuario a la aplicación",
        data: req.body
    });
};
exports.postUserLogin = postUserLogin;
