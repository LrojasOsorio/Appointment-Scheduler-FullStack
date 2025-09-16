"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const userEntities_1 = require("../entities/userEntities");
const envs_1 = require("./envs");
const turnEntities_1 = require("../entities/turnEntities");
const credentialEntities_1 = require("../entities/credentialEntities");
exports.AppDataSource = new typeorm_1.DataSource({
    type: "postgres",
    host: envs_1.DB_HOST,
    port: envs_1.DB_PORT,
    username: envs_1.DB_USERNAME,
    password: envs_1.DB_PASSWORD,
    database: envs_1.DB_DATABASE,
    synchronize: true,
    logging: true,
    entities: [userEntities_1.User, turnEntities_1.Turno, credentialEntities_1.Credencial],
    subscribers: [],
    migrations: [],
});
