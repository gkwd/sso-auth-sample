import { UnauthorizedError } from '@errors/error-types';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import type { JwtPayload } from 'jsonwebtoken';
import jwt from 'jsonwebtoken';

const ISSUER = 'auth-sso-sample';

export interface TokenPayload extends JwtPayload {
  user_id: string;
  email: string;
  type: 'access' | 'refresh';
  roles: string[];
  issuer: 'auth-sso-sample';
}

export function generateToken(bytes: number = 32): string {
  return crypto.randomBytes(bytes).toString('hex');
}

export async function hashToken(token: string): Promise<string> {
  return await bcrypt.hash(token, 10);
}

export async function verifyToken(
  token: string,
  hash: string,
): Promise<boolean> {
  return await bcrypt.compare(token, hash);
}

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET!;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;

export function generateRefreshToken(
  user_id: string,
  email: string,
  roles: string[],
): string {
  return jwt.sign(
    { user_id, email, type: 'refresh', roles, issuer: ISSUER },
    REFRESH_SECRET,
    {
      expiresIn: '1d',
    },
  );
}

export function verifyRefreshToken(token: string): TokenPayload {
  try {
    return jwt.verify(token, REFRESH_SECRET) as TokenPayload;
  } catch (error) {
    throw new UnauthorizedError('Invalid or expired token');
  }
}

export function generateAccessToken(
  user_id: string,
  email: string,
  roles: string[],
): string {
  return jwt.sign(
    { user_id, email, type: 'access', roles, issuer: ISSUER },
    ACCESS_SECRET,
    {
      expiresIn: '15m',
    },
  );
}

export function verifyAccessToken(token: string): TokenPayload {
  try {
    return jwt.verify(token, ACCESS_SECRET) as TokenPayload;
  } catch (error) {
    throw new UnauthorizedError('Invalid or expired token');
  }
}

export function decodeToken(token: string) {
  return jwt.decode(token) as TokenPayload;
}
