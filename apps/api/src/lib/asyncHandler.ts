import type { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Express 5 has built-in async support, but using a wrapper keeps error
 * handling explicit at the call site. Any thrown error or rejected promise
 * is forwarded to the central error handler.
 */
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>,
): RequestHandler {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
