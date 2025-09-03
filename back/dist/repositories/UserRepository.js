"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("../config/data-source");
const userEntities_1 = require("../entities/userEntities");
const UserRepository = data_source_1.AppDataSource.getRepository(userEntities_1.User);
exports.default = UserRepository;
