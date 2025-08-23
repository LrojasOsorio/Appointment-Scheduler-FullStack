"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const userRouter_1 = __importDefault(require("./routes/userRouter"));
const turnsRouter_1 = __importDefault(require("./routes/turnsRouter"));
const server = (0, express_1.default)();
server.use(express_1.default.json());
server.use(userRouter_1.default);
server.use(turnsRouter_1.default);
exports.default = server;
