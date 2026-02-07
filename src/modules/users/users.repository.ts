import { prisma } from '@database/prisma';
import { CreateUserType, UpdateUserType } from '@modules/users/users.types';

export async function create(data: CreateUserType) {
  return await prisma.user.create({ data });
}

export async function findByEmail(email: string) {
  return await prisma.user.findUnique({
    where: { email },
  });
}

export async function findById(id: string) {
  return await prisma.user.findUnique({
    where: { id },
  });
}

export async function getAll() {
  return await prisma.user.findMany();
}

export async function update(id: string, data: UpdateUserType) {
  return await prisma.user.update({
    where: { id },
    data: data,
  });
}

export async function deleteById(id: string) {
  return await prisma.user.delete({
    where: { id },
  });
}

export async function markEmailVerified(userId: string) {
  return await prisma.user.update({
    where: { id: userId },
    data: {
      isVerified: true,
    },
  });
}

export async function updatePassword(userId: string, password: string) {
  return await prisma.user.update({
    where: { id: userId },
    data: {
      password,
    },
  });
}
