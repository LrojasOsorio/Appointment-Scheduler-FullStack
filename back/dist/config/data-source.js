"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const userEntities_1 = require("../entities/userEntities");
const turnEntities_1 = require("../entities/turnEntities");
const credentialEntities_1 = require("../entities/credentialEntities");
exports.AppDataSource = new typeorm_1.DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "2627",
    database: "ensayadero",
    synchronize: true,
    logging: true,
    entities: [userEntities_1.User, turnEntities_1.Turno, credentialEntities_1.Credencial],
    subscribers: [],
    migrations: [],
});
