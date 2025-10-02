import { Request, Response, NextFunction } from 'express';
import { Metrics } from '../utils/Metrics';

export function metricsMiddleware(req: Request, res: Response, next: NextFunction): void {
  const startTime = Date.now();
  
  res.on('finish', () => {
    const duration = (Date.now() - startTime) / 1000;
    const route = req.route?.path || req.path;
    
    Metrics.incrementHttpRequests(req.method, route, res.statusCode);
    Metrics.observeHttpDuration(req.method, route, duration);
  });
  
  next();
}