import { DataSource } from "typeorm"
import { User } from "../entities/userEntities"
import { Turno } from "../entities/turnEntities"
import { Credencial } from "../entities/credentialEntities"


export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "2627",
    database: "ensayadero",
    synchronize: true,
    logging: true,
    entities: [User, Turno, Credencial],
    subscribers: [],
    migrations: [],
})