import { DataSource } from "typeorm"
import { User } from "../entities/userEntities"
import { DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_DATABASE } from "./envs";
import { Turno } from "../entities/turnEntities"
import { Credencial } from "../entities/credentialEntities"


export const AppDataSource = new DataSource({
    type: "postgres",
    host: DB_HOST,
    port: DB_PORT,
    username: DB_USERNAME,
    password: DB_PASSWORD,
    database: DB_DATABASE,
    synchronize: true,
    logging: true,
    entities: [User, Turno, Credencial],
    subscribers: [],
    migrations: [],
})

