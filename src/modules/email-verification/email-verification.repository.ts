import { prisma } from '@database/prisma';

export async function create(userId: string, token: string, expiresAt: Date) {
  return await prisma.emailVerificationToken.create({
    data: {
      userId,
      token,
      expiresAt,
    },
  });
}

export async function findByToken(token: string) {
  return await prisma.emailVerificationToken.findUnique({
    where: { token },
    include: { user: true },
  });
}

export async function markUsed(id: number) {
  return await prisma.emailVerificationToken.update({
    where: { id },
    data: { usedAt: new Date() },
  });
}

export async function deleteByUserId(userId: string) {
  return await prisma.emailVerificationToken.deleteMany({
    where: { userId: userId },
  });
}
