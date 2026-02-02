import { prisma } from '@database/prisma';

export async function createrefreshTokens(
  userId: string,
  tokenHash: string,
  expiresAt: Date,
) {
  return await prisma.refreshToken.create({
    data: {
      userId,
      token: tokenHash,
      expiresAt,
    },
  });
}

export async function revoke(token: string) {
  return prisma.refreshToken.update({
    where: { token },
    data: { revokedAt: new Date() },
  });
}

export async function revokeAllForUser(userId: string) {
  return prisma.refreshToken.updateMany({
    where: { userId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

export async function findrefreshTokens(tokenHash: string) {
  return await prisma.refreshToken.findUnique({
    where: {
      token: tokenHash,
    },
  });
}

export async function findActualRefreshTokens(tokenHash: string) {
  return await prisma.refreshToken.findUnique({
    where: {
      token: tokenHash,
      revokedAt: null,
      expiresAt: {
        gt: new Date(Date.now()),
      },
    },
  });
}

export async function deleterefreshTokens(tokenHash: string) {
  return await prisma.refreshToken.delete({
    where: {
      token: tokenHash,
    },
  });
}

export async function deleteAllUserrefreshTokenss(userId: string) {
  return await prisma.refreshToken.deleteMany({
    where: {
      userId,
    },
  });
}

export async function deleteExpiredTokens() {
  return await prisma.refreshToken.deleteMany({
    where: {
      expiresAt: {
        lt: new Date(Date.now()),
      },
    },
  });
}
