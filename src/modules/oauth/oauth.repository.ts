import { prisma } from '@database/prisma';

export async function createAuthCode(
  code: string,
  userId: string,
  clientId: string,
  expiresAt: Date,
) {
  return await prisma.authCode.create({
    data: {
      code,
      userId: userId,
      clientId: clientId,
      expiresAt: expiresAt,
      redirectUri: '',
    },
  });
}

export async function findByCode(code: string) {
  return await prisma.authCode.findFirstOrThrow({
    where: { code },
  });
}

export async function deleteByCode(code: string) {
  return await prisma.authCode.delete({
    where: { code },
  });
}
