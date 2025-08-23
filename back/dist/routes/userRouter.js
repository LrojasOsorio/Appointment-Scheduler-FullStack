"use strict";
// GET /users => Obtener el listado de todos los usuarios.
// GET /users/:id => Obtener el detalle de un usuario específico.
// POST /users/register => Registro de un nuevo usuario.
// POST /users/login => Login del usuario a la aplicación.
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const UsersController_1 = require("../controller/UsersController");
const userRouter = (0, express_1.Router)();
userRouter.get("/users", UsersController_1.getUserController);
userRouter.get("/users/:id", UsersController_1.getUserIdController);
userRouter.post("/users/register", UsersController_1.postUserRegister);
userRouter.post("/users/login", UsersController_1.postUserLogin);
exports.default = userRouter;
