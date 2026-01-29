import { ForbiddenError, NotFoundError } from '@errors/error-types';
import * as repo from '@modules/email-verification/email-verification.repository';
import * as userRepo from '@modules/users/users.repository';
import * as userService from '@modules/users/users.service';
import { hashPassword } from '@utils/password';
import { generateToken } from '@utils/token';

export async function request(email: string) {
  const user = await userRepo.findByEmail(email);
  if (!user) throw new NotFoundError('User not found');

  await repo.deleteByUserId(user.id);

  const token = generateToken();
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

  await repo.create(user.id, token, expiresAt);

  return token;
}

export async function reset(token: string, newPassword: string) {
  const record = await repo.findByToken(token);

  if (!record || record.used_at || record.expires_at < new Date()) {
    throw new ForbiddenError('Invalid or expired token');
  }

  const hash = await hashPassword(newPassword);

  await userService.updatePassword(record.user_id, hash);
  await repo.markUsed(record.id);
}
