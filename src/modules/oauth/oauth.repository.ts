import { prisma } from '@database/prisma';

export async function createAuthCode(
  code: string,
  userId: string,
  clientId: string,
  expiresAt: Date,
) {
  return await prisma.authCodes.create({
    data: {
      code,
      user_id: userId,
      client_id: clientId,
      expires_at: expiresAt,
      redirectUris: '',
    },
  });
}

export async function findByCode(code: string) {
  return await prisma.authCodes.findFirstOrThrow({
    where: { code },
  });
}

export async function deleteByCode(code: string) {
  return await prisma.authCodes.delete({
    where: { code },
  });
}
