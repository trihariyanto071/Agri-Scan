import { Router } from 'express';
import { samples } from '../data/samples.js';

export const samplesRouter: Router = Router();

samplesRouter.get('/', (_req, res) => {
  // Lightweight catalog: id + crop + classification, suitable for a chip
  // selector or a mobile sample picker. Full payload at /scan/mock.
  res.json({
    count: samples.length,
    samples: samples.map((s) => ({
      id: s.id,
      crop: s.crop,
      cropLatin: s.cropLatin,
      classification: s.classification,
      severity: s.severity,
      confidence: s.confidence,
    })),
  });
});
