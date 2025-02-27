"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeOrmConfig = void 0;
const dotenv = require("dotenv");
dotenv.config();
exports.typeOrmConfig = {
    type: 'oracle',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    serviceName: process.env.DB_SERVICE_NAME,
    sid: process.env.DB_SERVICE_NAME,
    schema: process.env.DB_SCHEMA,
    synchronize: false,
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    extra: {
        poolMin: Number(process.env.POOL_MIN),
        poolMax: Number(process.env.POOL_MAX),
    },
};
//# sourceMappingURL=database.config.js.map