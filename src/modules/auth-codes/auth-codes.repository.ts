import { prisma } from '@database/prisma';

export async function createAuthCode(
  code: string,
  userId: string,
  clientId: string,
  redirect_uri: string,
) {
  return await prisma.authCodes.create({
    data: {
      user_id: userId,
      client_id: clientId,
      redirectUris: redirect_uri,
      code,
      expires_at: new Date(Date.now() + 15 * 60000), // 15 min after
    },
  });
}

export async function updateUsedAuthCode(code: string) {
  return await prisma.authCodes.update({
    where: { code },
    data: { used: true },
  });
}

export async function getAuthCodeByCode(code: string) {
  return await prisma.authCodes.findUnique({
    where: {
      code,
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          userRoles: {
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
  return await prisma.authCodes.delete({
    where: {
      code,
    },
  });
}
