import 'dotenv/config';

import express from 'express';
import cors from 'cors';

import healthRouter from './routes/health';
import { notFound, errorHandler } from './middlewares/errorHandler';
import { redis, connectRedis } from './utils/redis';

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000' }));
app.use(express.json());

app.use('/health', healthRouter);

app.use(notFound);
app.use(errorHandler);

const server = app.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
});
void connectRedis();

function shutdown(): void {
  server.close(() => {
    redis.disconnect();
    process.exit(0);
  });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
