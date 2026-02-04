import type { NextFunction, Request, Response } from 'express';
import z from 'zod';

type ValidateSchemas = {
  body?: z.ZodSchema;
  params?: z.ZodSchema;
  query?: z.ZodSchema;
};

// MyReqParams, MyResBody, MyReqBody, MyReqQuery
export const schemaValidate = (schemas: ValidateSchemas) => {
  return (
    req: Request<
      z.infer<typeof schemas.params>,
      unknown,
      z.infer<typeof schemas.body>,
      z.infer<typeof schemas.query>
    >,
    res: Response,
    next: NextFunction,
  ) => {
    if (schemas.body) {
      req.body = schemas.body.parse(req.body);
    }

    if (schemas.params) {
      req.params = schemas.params.parse(req.params);
    }

    if (schemas.query) {
      req.query = schemas.query.parse(req.query);
    }

    next();
  };
};
