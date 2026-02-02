import { prisma } from '@database/prisma';
import { ClientUpdateInputObjectSchema } from '@generated/validator/schemas';
import z from 'zod';

export async function create(
  clientSecret: string,
  name: string,
  redirectUris: string[],
) {
  return prisma.client.create({
    data: {
      name,
      redirectUris,
      secret: clientSecret,
    },
  });
}

type ClientUpdateType = z.infer<typeof ClientUpdateInputObjectSchema>;

export async function update(id: string, data: ClientUpdateType) {
  return prisma.client.update({
    where: { id },
    data: data,
  });
}

export async function deleteClient(id: string) {
  return prisma.client.update({
    where: { id },
    data: { deletedAt: new Date(Date.now()) },
  });
}

export async function findById(id: string) {
  return await prisma.client.findUnique({
    where: { id },
  });
}

export async function findByCode(code: string) {
  return await prisma.client.findUnique({
    where: { secret: code },
  });
}
