import { prisma } from '@database/prisma';

export async function create(data: { name: string; description?: string }) {
  return await prisma.role.create({
    data: data,
  });
}

export async function findByName(name: string) {
  return await prisma.role.findUnique({
    where: { name },
  });
}

export async function findById(id: number) {
  return await prisma.role.findUnique({
    where: { id },
  });
}

export async function findAll() {
  return await prisma.role.findMany();
}

export async function update(
  id: number,
  data: { name?: string; description?: string },
) {
  return await prisma.role.update({
    where: { id },
    data: data,
  });
}

export async function deleteById(id: number) {
  return await prisma.role.delete({
    where: { id },
  });
}

export async function getDefaultRole() {
  return await prisma.role.findFirst({
    where: { name: 'USER' },
  });
}
