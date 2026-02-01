import { prisma } from '@database/prisma';

export async function countByrole_id(role_id: number) {
  return await prisma.userRoles.count({
    where: {
      role_id: role_id,
    },
  });
}

export async function assignRole(user_id: string, role_id: number) {
  return await prisma.userRoles.create({
    data: {
      user_id: user_id,
      role_id: role_id,
    },
  });
}

export async function removeRole(user_id: string, role_id: number) {
  return await prisma.userRoles.deleteMany({
    where: {
      user_id: user_id,
      role_id: role_id,
    },
  });
}

export async function removeAllRoles(user_id: string) {
  return await prisma.userRoles.deleteMany({
    where: {
      user_id: user_id,
      // AND: {
      //   role: {
      //     name: "user"
      //   }
      // }
    },
  });
}

export async function getUserRoles(user_id: string) {
  return await prisma.userRoles.findMany({
    where: {
      user_id: user_id,
    },
    // select: {
    //   role: {
    //     select: {
    //       name: true,
    //     },
    //   },
    // },
    include: {
      role: true,
    },
  });
}

export async function hasRole(user_id: string, role_id: number) {
  return await prisma.userRoles.findFirst({
    where: {
      user_id: user_id,
      role_id: role_id,
    },
  });
}

export async function getRoleUsers(role_id: number) {
  return await prisma.userRoles.findMany({
    where: {
      role_id: role_id,
    },
    include: {
      user: true,
    },
  });
}
