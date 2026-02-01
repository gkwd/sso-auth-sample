import { prisma } from '@database/prisma';

export async function createAuthCode(
  code: string,
  userId: string,
  clientId: string,
) {
  return await prisma.authCodes.create({
    data: {
      user_id: userId,
      client_id: clientId,
      code,
      expires_at: new Date(Date.now() + 15 * 60000), // 15 min after
    },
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
