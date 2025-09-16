"use strict";
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DB_DATABASE = exports.DB_PASSWORD = exports.DB_USERNAME = exports.DB_PORT = exports.DB_HOST = exports.PORT = void 0;
require("dotenv/config");
exports.PORT = process.env.PORT
    ? parseInt(process.env.PORT, 10)
    : 3001;
exports.DB_HOST = (_a = process.env.DB_HOST) !== null && _a !== void 0 ? _a : "localhost";
exports.DB_PORT = process.env.DB_PORT
    ? parseInt(process.env.DB_PORT, 10)
    : 5432;
exports.DB_USERNAME = (_b = process.env.DB_USERNAME) !== null && _b !== void 0 ? _b : "postgres";
exports.DB_PASSWORD = (_c = process.env.DB_PASSWORD) !== null && _c !== void 0 ? _c : "password";
exports.DB_DATABASE = (_d = process.env.DB_DATABASE) !== null && _d !== void 0 ? _d : "mydb";
