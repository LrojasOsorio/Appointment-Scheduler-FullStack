"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("../config/data-source");
const credentialEntities_1 = require("../entities/credentialEntities");
const CredencialRepository = data_source_1.AppDataSource.getRepository(credentialEntities_1.Credencial);
exports.default = CredencialRepository;
