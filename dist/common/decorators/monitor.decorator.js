"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Monitor = exports.MONITOR_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.MONITOR_KEY = 'monitor';
const Monitor = () => (0, common_1.SetMetadata)(exports.MONITOR_KEY, true);
exports.Monitor = Monitor;
//# sourceMappingURL=monitor.decorator.js.map