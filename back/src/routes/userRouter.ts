// GET /users => Obtener el listado de todos los usuarios.
// GET /users/:id => Obtener el detalle de un usuario específico.
// POST /users/register => Registro de un nuevo usuario.
// POST /users/login => Login del usuario a la aplicación.

import { Request, Response, Router } from "express";
import { getUserController, getUserIdController, postUserLogin, postUserRegister } from "../controller/UsersController";

const userRouter = Router(); 

userRouter.get("/users", getUserController)

userRouter.get("/users/:id", getUserIdController)

userRouter.post("/users/register", postUserRegister)

userRouter.post("/users/login", postUserLogin)
export default userRouter; 