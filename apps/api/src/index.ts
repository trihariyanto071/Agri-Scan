import express, {
  type ErrorRequestHandler,
  type Request,
  type Response,
} from 'express';
import cors from 'cors';
import { config } from './config.js';
import { healthRouter } from './routes/health.js';
import { waitlistRouter } from './routes/waitlist.js';
import { scanRouter } from './routes/scan.js';
import { samplesRouter } from './routes/samples.js';
import { HttpError } from './lib/httpError.js';

const app = express();

// JSON only; no urlencoded forms in this API. Cap payload to keep memory
// predictable. Image uploads (when added) will live on a different route
// with multer or formidable.
app.use(express.json({ limit: '64kb' }));

app.use(
  cors({
    origin(origin, callback) {
      // Allow tools without origin (curl, server-to-server) and any in the
      // allowlist. Reject everything else explicitly so misconfigured
      // deploys fail loudly instead of silently leaking.
      if (!origin) return callback(null, true);
      if (config.corsOrigins.includes(origin)) return callback(null, true);
      callback(new Error(`CORS: origin ${origin} not allowed`));
    },
    credentials: false,
  }),
);

// All public endpoints sit under /api/*. Web client's Vite proxy and any
// reverse proxy on the deploy target route by this prefix.
app.use('/api/health', healthRouter);
app.use('/api/waitlist', waitlistRouter);
app.use('/api/scan', scanRouter);
app.use('/api/samples', samplesRouter);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ ok: false, code: 'not_found' });
});

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({
      ok: false,
      code: err.code,
      message: err.message,
      ...(err.details ? { details: err.details } : {}),
    });
    return;
  }
  // Unexpected: log full error server-side, return generic to client.
  console.error('[api] unhandled error:', err);
  res.status(500).json({
    ok: false,
    code: 'internal_error',
    message: 'Internal Server Error',
  });
};
app.use(errorHandler);

const server = app.listen(config.port, () => {
  console.log(
    `[api] listening on http://localhost:${config.port} (v${config.version})`,
  );
  console.log(`[api] cors origins: ${config.corsOrigins.join(', ') || '(none)'}`);
  console.log(`[api] data dir: ${config.dataDir}`);
});

// Graceful shutdown so the JSON store has a chance to flush.
const shutdown = (signal: string) => {
  console.log(`[api] ${signal} received, closing server...`);
  server.close(() => {
    console.log('[api] server closed.');
    process.exit(0);
  });
  // Hard cap so a stuck connection cannot keep the process alive forever.
  setTimeout(() => {
    console.warn('[api] forced exit after 5s.');
    process.exit(1);
  }, 5000).unref();
};
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
