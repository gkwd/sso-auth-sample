import { UnauthorizedError } from '@errors/error-types';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';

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

export function generateRefreshToken(user_id: string, email: string): string {
  return jwt.sign({ user_id, email, type: 'refresh' }, REFRESH_SECRET, {
    expiresIn: '1d',
  });
}

export function verifyRefreshToken(token: string) {
  return jwt.verify(token, REFRESH_SECRET);

  // (err, decoded) => {
  //   if (err) {
  //     throw new UnauthorizedError('Invalid or expired token');
  //   }
  //   return decoded;
  // }
}

export function generateAccessToken(user_id: string, email: string): string {
  return jwt.sign({ user_id, email, type: 'access' }, ACCESS_SECRET, {
    expiresIn: '15m',
  });
}

export function verifyAccessToken(token: string) {
  try {
    return jwt.verify(token, ACCESS_SECRET, (err, decoded) => {
      if (err) {
        throw new UnauthorizedError('Invalid or expired token');
      }
      return decoded;
    });
  } catch (error) {
    throw new Error('Invalid access token');
  }
}

export function decodeToken(token: string) {
  return jwt.decode(token);
}
