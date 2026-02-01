import { ConflictError } from '@errors/error-types';
import * as refreshRepo from '@modules/refresh-tokens/refresh-tokens.repository';
import { getRolesOfUser } from '@modules/user-roles/user-roles.service';
import { getUserById } from '@modules/users/users.service';
import { generateAccessToken, generateRefreshToken } from '@utils/token';

export async function generate(userId: string, email: string) {
  const userRoles = await getRolesOfUser(userId);
  const token = generateRefreshToken(
    userId,
    email,
    userRoles.map((role) => role.role.name),
  );

  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  await refreshRepo.createrefreshTokens(userId, token, expiresAt);
  return token;
}

export async function refresh(token: string) {
  const record = await refreshRepo.findrefreshTokens(token);

  if (!record || record.revoked_at || record.expires_at < new Date()) {
    throw new ConflictError('Invalid or expired refresh token');
  }
  const user = await getUserById(record.user_id);
  const userRoles = await getRolesOfUser(user.id);

  await refreshRepo.revoke(token);
  const newToken = await generate(record.user_id, user.email);
  const accessToken = generateAccessToken(
    record.user_id,
    user.email,
    userRoles.map((role) => role.role.name),
  );

  return { accessToken, refreshToken: newToken };
}

export async function revoke(token: string) {
  await refreshRepo.revoke(token);
}

export async function revokeAllForUser(userId: string) {
  await refreshRepo.revokeAllForUser(userId);
}
