import { resolve } from 'node:path';

const env = process.env;

function intEnv(key: string, fallback: number): number {
  const raw = env[key];
  if (!raw) return fallback;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) ? n : fallback;
}

function listEnv(key: string, fallback: string[]): string[] {
  const raw = env[key];
  if (!raw) return fallback;
  return raw.split(',').map((s) => s.trim()).filter(Boolean);
}

export const config = {
  port: intEnv('PORT', 3000),
  corsOrigins: listEnv('CORS_ORIGINS', [
    'http://localhost:5173',
    'http://localhost:4173',
  ]),
  dataDir: resolve(process.cwd(), env.DATA_DIR ?? './data'),
  version: '0.1.0',
  /** Simulated inference latency for /scan/mock; matches web ScanDemo's ANALYZE_MS. */
  scanLatencyMs: 720,
} as const;
