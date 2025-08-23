import express from "express"
import userRouter from "./routes/userRouter";
import turnsRouter from "./routes/turnsRouter";

const server = express();

server.use(express.json())
server.use(userRouter)
server.use(turnsRouter)


export default server; 
