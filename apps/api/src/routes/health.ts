import { Router } from 'express';
import { config } from '../config.js';

const startedAt = Date.now();

export const healthRouter: Router = Router();

healthRouter.get('/', (_req, res) => {
  res.json({
    ok: true,
    version: config.version,
    uptimeSec: Math.round((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString(),
  });
});
