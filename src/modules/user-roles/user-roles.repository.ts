import { prisma } from '@database/prisma';

export async function countByrole_id(role_id: number) {
  return await prisma.userRole.count({
    where: {
      roleId: role_id,
    },
  });
}

export async function assignRole(user_id: string, role_id: number) {
  return await prisma.userRole.create({
    data: {
      userId: user_id,
      roleId: role_id,
    },
  });
}

export async function removeRole(user_id: string, role_id: number) {
  return await prisma.userRole.deleteMany({
    where: {
      userId: user_id,
      roleId: role_id,
    },
  });
}

export async function removeAllRoles(user_id: string) {
  return await prisma.userRole.deleteMany({
    where: {
      userId: user_id,
      // AND: {
      //   role: {
      //     name: "user"
      //   }
      // }
    },
  });
}

export async function getUserRoles(user_id: string) {
  return await prisma.userRole.findMany({
    where: {
      userId: user_id,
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
  return await prisma.userRole.findFirst({
    where: {
      userId: user_id,
      roleId: role_id,
    },
  });
}

export async function getRoleUsers(role_id: number) {
  return await prisma.userRole.findMany({
    where: {
      roleId: role_id,
    },
    include: {
      user: true,
    },
  });
}
