import { prisma } from '@database/prisma';

export async function createAuthCode(
  code: string,
  userId: string,
  clientId: string,
  redirect_uri: string,
) {
  return await prisma.authCode.create({
    data: {
      userId: userId,
      clientId: clientId,
      redirectUri: redirect_uri,
      code,
      expiresAt: new Date(Date.now() + 15 * 60000), // 15 min after
    },
  });
}

export async function updateUsedAuthCode(code: string) {
  return await prisma.authCode.update({
    where: { code },
    data: { used: true },
  });
}

export async function getAuthCodeByCode(code: string) {
  return await prisma.authCode.findUnique({
    where: {
      code,
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          userRole: {
            select: {
              role: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      },
    },
    // select: {
    //   user: {
    //     select: {
    //       email: true,
    //     },
    //   },
    // },
  });
}

export async function removeAuthCode(code: string) {
  return await prisma.authCode.delete({
    where: {
      code,
    },
  });
}
