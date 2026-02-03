import { ForbiddenError, UnauthorizedError } from '@errors/error-types';
import { verifyAccessToken } from '@utils/token';
import { NextFunction, Request, Response } from 'express';

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    throw new UnauthorizedError('No token provided');
  }
  const payload = verifyAccessToken(token);
  // as
  // {
  //   id: string;
  //   email: string;
  //   roles: string[];
  // };
  req.user = payload;
  next();
}

export function authorize(...allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new UnauthorizedError('Not authenticated');
    }

    const hasRole = req.user.roles.some((role) => allowedRoles.includes(role));
    if (!hasRole) {
      throw new ForbiddenError('Access denied');
    }

    next();
  };
}
