import express from "express"
import userRouter from "./routes/userRouter";
import turnsRouter from "./routes/turnsRouter";
import cors from "cors";

const server = express();

server.use(express.json())
server.use(cors())
server.use(userRouter)
server.use(turnsRouter)


export default server; 
