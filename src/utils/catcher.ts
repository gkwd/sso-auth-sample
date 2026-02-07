import type { NextFunction, Request, RequestHandler, Response } from 'express';

export function catcher(handler: Function): RequestHandler {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      next(error);
    }
  };
}
