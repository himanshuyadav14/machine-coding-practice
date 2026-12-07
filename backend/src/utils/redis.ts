import Redis from 'ioredis';

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

// lazyConnect: the server still boots when Redis isn't running.
export const redis = new Redis(redisUrl, {
  lazyConnect: true,
  maxRetriesPerRequest: 1,
  retryStrategy: (times: number) => Math.min(times * 500, 5000),
});

let warned = false;
redis.on('error', (err: Error) => {
  if (!warned) {
    console.warn(`[redis] unavailable at ${redisUrl}: ${err.message}`);
    warned = true;
  }
});
redis.on('ready', () => {
  warned = false;
  console.log(`[redis] connected to ${redisUrl}`);
});

export async function connectRedis(): Promise<void> {
  try {
    await redis.connect();
  } catch {
    // Logged by the error handler; the app keeps running without Redis.
  }
}
