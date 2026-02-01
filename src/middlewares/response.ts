import type { NextFunction, Request, Response } from 'express';
const responseWrapper = (req: Request, res: Response, next: NextFunction) => {
  // Custom success response method
  res.success = (data: any, code: number, meta?: any) =>
    res.status(code).json({
      success: true,
      data,
      meta,
    });

  // Custom error response method
  res.error = (error: any, code: number, meta?: any) =>
    res.status(code).json({
      success: false,
      error,
      meta,
    });

  next();
};

export default responseWrapper;
