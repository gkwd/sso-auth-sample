import { Prisma } from '@generated/prisma/client';
import type { NextFunction, Request, Response } from 'express';
import AppError from './app-error';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // AppError — наша кастомная ошибка
  if (err instanceof AppError) {
    return res.error(
      {
        message: err.message,
        name: err.name,
      },
      err.statusCode || 500,
    );
    // .status(err.statusCode).json({
    //   status: 'error',
    //   message: err.message,
    // });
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
    // return res.status(400).json({
    //   status: 'error',
    //   message: 'Invalid data provided',
    // });
  }

  // Неизвестная ошибка
  console.error('Unexpected error:', err);

  return res.error(
    {
      message: err.message,
      name: err.name,
    },
    500,
  );
  // .status(500).json({
  //   status: 'error',
  //   message:
  //     process.env.NODE_ENV === 'production'
  //       ? 'Internal server error'
  //       : err.message,
  // });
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

    // .status(409).json({
    //   status: 'error',
    //   message: 'Resource already exists',
    // });

    case 'P2025':
      return res.error(
        {
          message: err.message,
          name: err.name,
        },
        404,
        { plugin: 'Prisma' },
      );
    // return res.status(404).json({
    //   status: 'error',
    //   message: 'Resource not found',
    // });

    case 'P2003':
      return res.error(
        {
          message: err.message,
          name: err.name,
        },
        400,
        { plugin: 'Prisma' },
      );
    // return res.status(400).json({
    //   status: 'error',
    //   message: 'Invalid reference',
    // });

    default:
      return res.error(
        {
          message: 'Database operation failed',
          name: 'Default catch',
        },
        409,
        { plugin: 'Prisma' },
      );
    // return res.status(400).json({
    //   status: 'error',
    //   message: 'Database operation failed',
    // });
  }
}

// 404 для несуществующих роутов
export function notFoundHandler(req: Request, res: Response) {
  res.error(
    { message: `Resource ${req.originalUrl} not found`, name: 'NotFoundError' },
    404,
  );
  // res.status(404).json({
  //   status: 'error',
  //   message: `Route ${req.originalUrl} not found`,
  // });
}
