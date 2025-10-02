import { Router, Request, Response } from 'express';
import { Metrics } from '../utils/Metrics';

const router = Router();

router.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Service is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

router.get('/metrics', async (req: Request, res: Response) => {
  res.set('Content-Type', Metrics.getRegistry().contentType);
  const metrics = await Metrics.getRegistry().metrics();
  res.send(metrics);
});

export { router as healthRoutes };