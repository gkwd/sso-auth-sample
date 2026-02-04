import { Prisma } from '@generated/prisma/client';
import type { NextFunction, Request, Response } from 'express';
import z, { ZodError } from 'zod';
import AppError from './app-error';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof AppError) {
    return res.error(
      {
        message: err.message,
        name: err.name,
      },
      err.statusCode,
    );
  }

  // Prisma ошибки
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    return handlePrismaError(err, res);
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    return res.error(
      {
        message: err.message,
        name: err.name,
      },
      400,
    );
  }
  if (err instanceof ZodError) return handleZodError(err, res);

  // Неизвестная ошибка
  console.error('Unexpected error:', err);

  return res.error(
    {
      message: err.message,
      name: err.name,
    },
    500,
  );
}

function handleZodError(err: ZodError, res: Response) {
  return res.error(
    {
      name: 'Runtime Validation',
      message: 'Runtime Validation failed',
      fields: z.treeifyError(err),
    },
    400,
    { plugin: 'zod' },
  );
}

function handlePrismaError(
  err: Prisma.PrismaClientKnownRequestError,
  res: Response,
) {
  switch (err.code) {
    case 'P2002':
      return res.error(
        {
          message: err.message,
          name: err.name,
        },
        409,
        { plugin: 'Prisma' },
      );

    case 'P2025':
      return res.error(
        {
          message: err.message,
          name: err.name,
        },
        404,
        { plugin: 'Prisma' },
      );

    case 'P2003':
      return res.error(
        {
          message: err.message,
          name: err.name,
        },
        400,
        { plugin: 'Prisma' },
      );

    default:
      return res.error(
        {
          message: 'Database operation failed',
          name: 'Default catch',
        },
        409,
        { plugin: 'Prisma' },
      );
  }
}

export function notFoundHandler(req: Request, res: Response) {
  res.error(
    {
      message: `Resource ${req.originalUrl} not found`,
      name: 'NotFoundError handler',
    },
    404,
  );
}
