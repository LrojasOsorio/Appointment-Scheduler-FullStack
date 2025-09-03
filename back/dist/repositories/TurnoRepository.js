"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("../config/data-source");
const turnEntities_1 = require("../entities/turnEntities");
const TurnoRepository = data_source_1.AppDataSource.getRepository(turnEntities_1.Turno);
exports.default = TurnoRepository;
