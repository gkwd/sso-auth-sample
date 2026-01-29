import { prisma } from '@database/prisma';

export async function create(userId: string, token: string, expiresAt: Date) {
  return await prisma.passwordResetTokens.create({
    data: {
      user_id: userId,
      token,
      expires_at: expiresAt,
    },
  });
}

export async function findByToken(token: string) {
  return await prisma.passwordResetTokens.findUnique({
    where: { token },
    include: { user: true },
  });
}

export async function markUsed(id: number) {
  return await prisma.passwordResetTokens.update({
    where: { id },
    data: { used_at: new Date() },
  });
}

export async function deleteByUserId(userId: string) {
  return await prisma.passwordResetTokens.deleteMany({
    where: { user_id: userId },
  });
}
