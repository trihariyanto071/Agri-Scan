import { Router } from 'express';
import { z } from 'zod';
import { asyncHandler } from '../lib/asyncHandler.js';
import { badRequest } from '../lib/httpError.js';
import * as waitlist from '../store/waitlist.js';

export const waitlistRouter: Router = Router();

const SUBMIT_BODY = z.object({
  email: z
    .string()
    .trim()
    .min(3)
    .max(254)
    .email('Email tidak valid.'),
  // Optional free-form tag from the client (e.g. "footer-form", "qr-poster").
  source: z.string().trim().max(64).optional(),
});

waitlistRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const parsed = SUBMIT_BODY.safeParse(req.body);
    if (!parsed.success) {
      throw badRequest(
        'invalid_body',
        'Periksa email yang dikirim.',
        parsed.error.flatten(),
      );
    }
    const entry = await waitlist.insert({
      email: parsed.data.email,
      source: parsed.data.source ?? null,
    });
    const total = await waitlist.count();
    res.status(201).json({
      ok: true,
      id: entry.id,
      count: total,
      // Don't echo the email back; the client already has it.
    });
  }),
);

waitlistRouter.get(
  '/count',
  asyncHandler(async (_req, res) => {
    const total = await waitlist.count();
    res.json({ count: total });
  }),
);
