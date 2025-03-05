import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class MonitorInterceptor implements NestInterceptor {
  private readonly logger = new Logger('MonitorInterceptor');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const method = request.method;
    const url = request.url;
    const startTime = Date.now();

    return next.handle().pipe(
      tap({
        next: (data) => {
          const endTime = Date.now();
          this.logger.log(
            `[SUCCESS] ${method} ${url} - ${endTime - startTime}ms - Request successful`
          );
        },
        error: (error) => {
          const endTime = Date.now();
          this.logger.error(
            `[FAILED] ${method} ${url} - ${endTime - startTime}ms - ${error.message}`
          );
        },
      }),
    );
  }
}