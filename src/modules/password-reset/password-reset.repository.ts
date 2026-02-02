import { prisma } from '@database/prisma';

export async function create(userId: string, token: string, expiresAt: Date) {
  return await prisma.passwordResetToken.create({
    data: {
      userId,
      token,
      expiresAt,
    },
  });
}

export async function findByToken(token: string) {
  return await prisma.passwordResetToken.findUnique({
    where: { token },
    include: { user: true },
  });
}

export async function markUsed(id: number) {
  return await prisma.passwordResetToken.update({
    where: { id },
    data: { usedAt: new Date() },
  });
}

export async function deleteByUserId(userId: string) {
  return await prisma.passwordResetToken.deleteMany({
    where: { userId },
  });
}
