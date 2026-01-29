import { prisma } from '@database/prisma';

export async function createrefreshTokens(
  userId: string,
  tokenHash: string,
  expiresAt: Date,
) {
  return await prisma.refreshTokens.create({
    data: {
      user_id: userId,
      token: tokenHash,
      expires_at: expiresAt,
    },
  });
}

export async function revoke(token: string) {
  return prisma.refreshTokens.update({
    where: { token },
    data: { revoked_at: new Date() },
  });
}

export async function revokeAllForUser(userId: string) {
  return prisma.refreshTokens.updateMany({
    where: { user_id: userId, revoked_at: null },
    data: { revoked_at: new Date() },
  });
}

export async function findrefreshTokens(tokenHash: string) {
  return await prisma.refreshTokens.findUnique({
    where: {
      token: tokenHash,
    },
  });
}

export async function findActualRefreshTokens(tokenHash: string) {
  return await prisma.refreshTokens.findUnique({
    where: {
      token: tokenHash,
      revoked_at: null,
      expires_at: {
        gt: new Date(Date.now()),
      },
    },
  });
}

export async function deleterefreshTokens(tokenHash: string) {
  return await prisma.refreshTokens.delete({
    where: {
      token: tokenHash,
    },
  });
}

export async function deleteAllUserrefreshTokenss(userId: string) {
  return await prisma.refreshTokens.deleteMany({
    where: {
      user_id: userId,
    },
  });
}

export async function deleteExpiredTokens() {
  return await prisma.refreshTokens.deleteMany({
    where: {
      expires_at: {
        lt: new Date(Date.now()),
      },
    },
  });
}
