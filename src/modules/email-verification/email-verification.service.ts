import { ForbiddenError } from '@errors/error-types';
import * as repo from '@modules/email-verification/email-verification.repository';
import * as userRepo from '@modules/users/users.repository';
import { generateToken } from '@utils/token';

export async function create(userId: string) {
  await repo.deleteByUserId(userId);

  const token = generateToken();
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  await repo.create(userId, token, expiresAt);

  return token;
}

export async function verify(token: string) {
  const record = await repo.findByToken(token);

  if (!record || record.used_at || record.expires_at < new Date()) {
    throw new ForbiddenError('Invalid or expired token');
  }

  await repo.markUsed(record.id);
  await userRepo.markEmailVerified(record.user_id);
}
