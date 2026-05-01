import { Router } from 'express';
import { z } from 'zod';
import { asyncHandler } from '../lib/asyncHandler.js';
import { badRequest, notFound } from '../lib/httpError.js';
import { config } from '../config.js';
import { findSample, samples } from '../data/samples.js';

export const scanRouter: Router = Router();

const MOCK_BODY = z.object({
  // If omitted, return a random sample. Useful for "Scan something" demos
  // that have no specific target.
  sampleId: z.string().min(1).max(64).optional(),
});

scanRouter.post(
  '/mock',
  asyncHandler(async (req, res) => {
    const parsed = MOCK_BODY.safeParse(req.body ?? {});
    if (!parsed.success) {
      throw badRequest('invalid_body', 'Periksa payload scan/mock.');
    }

    let sample;
    if (parsed.data.sampleId) {
      sample = findSample(parsed.data.sampleId);
      if (!sample) {
        throw notFound(
          'sample_not_found',
          `Sample dengan id "${parsed.data.sampleId}" tidak ditemukan.`,
        );
      }
    } else {
      const idx = Math.floor(Math.random() * samples.length);
      sample = samples[idx];
    }

    if (!sample) {
      // Defensive: catalog should never be empty, but tsc with
      // noUncheckedIndexedAccess wants the narrowing.
      throw notFound('catalog_empty', 'Katalog sample kosong.');
    }

    // Simulate inference latency so the client's loading state is exercised.
    await new Promise((resolve) =>
      setTimeout(resolve, config.scanLatencyMs),
    );

    res.json({
      ok: true,
      latencyMs: config.scanLatencyMs,
      simulated: true,
      result: sample,
    });
  }),
);
