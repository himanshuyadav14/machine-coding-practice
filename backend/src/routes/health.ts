import { Router, type Request, type Response } from 'express';
import { redis } from '../utils/redis';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  let redisStatus: 'up' | 'down' = 'down';
  try {
    if (redis.status === 'ready' && (await redis.ping()) === 'PONG') {
      redisStatus = 'up';
    }
  } catch {
    redisStatus = 'down';
  }

  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    redis: redisStatus,
  });
});

export default router;
