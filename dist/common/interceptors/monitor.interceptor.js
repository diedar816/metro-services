"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MonitorInterceptor = void 0;
const common_1 = require("@nestjs/common");
const operators_1 = require("rxjs/operators");
let MonitorInterceptor = class MonitorInterceptor {
    constructor() {
        this.logger = new common_1.Logger('MonitorInterceptor');
    }
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const method = request.method;
        const url = request.url;
        const startTime = Date.now();
        return next.handle().pipe((0, operators_1.tap)({
            next: (data) => {
                const endTime = Date.now();
                this.logger.log(`[SUCCESS] ${method} ${url} - ${endTime - startTime}ms - Request successful`);
            },
            error: (error) => {
                const endTime = Date.now();
                this.logger.error(`[FAILED] ${method} ${url} - ${endTime - startTime}ms - ${error.message}`);
            },
        }));
    }
};
exports.MonitorInterceptor = MonitorInterceptor;
exports.MonitorInterceptor = MonitorInterceptor = __decorate([
    (0, common_1.Injectable)()
], MonitorInterceptor);
//# sourceMappingURL=monitor.interceptor.js.map