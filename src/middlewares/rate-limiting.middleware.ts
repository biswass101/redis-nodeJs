import { RateLimiterRedis } from 'rate-limiter-flexible';
import { redis } from '../config/redis.config.js';
import type { NextFunction, Request, Response } from 'express';


const rateLimiterAll = new RateLimiterRedis({
    storeClient: redis,
    keyPrefix: "rateLimiterAll",
    points: 5,
    duration: 120
});


const profileLimiter = new RateLimiterRedis({
    storeClient: redis,
    keyPrefix: "profileLimiter",
    points: 5,
    duration: 60
})

export const rateLimitingMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await rateLimiterAll.consume(req.ip as string);
        next();
    } catch (err) {
        res.status(429).json({ message: 'Too many requests' });
    }
}

export const profileRateLimitingMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await profileLimiter.consume(req.ip as string);
        next();
    } catch (err) {
        res.status(429).json({ message: 'Too many requests to profile visiting' });
    }
}