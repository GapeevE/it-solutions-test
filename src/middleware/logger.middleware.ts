import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');
  use(req: Request, res: Response, next: NextFunction) {
    const startedAt = performance.now();
    res.once('finish', () => {
      this.logger.log(
        `${req.method} ${req.path} ${res.statusCode} ${performance.now() - startedAt}ms`,
      );
    });
    next();
  }
}
