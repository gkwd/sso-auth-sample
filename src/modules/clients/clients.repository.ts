import { prisma } from '@database/prisma';
import { ClientsUpdateInputObjectSchema } from '@generated/validator/schemas';
import z from 'zod';

export async function create(
  clientSecret: string,
  name: string,
  redirectUris: string[],
) {
  return prisma.clients.create({
    data: {
      name,
      redirectUris,
      secret: clientSecret,
    },
  });
}

type ClientUpdateType = z.infer<typeof ClientsUpdateInputObjectSchema>;

export async function update(id: string, data: ClientUpdateType) {
  return prisma.clients.update({
    where: { id },
    data: data,
  });
}

export async function deleteClient(id: string) {
  return prisma.clients.update({
    where: { id },
    data: { deleted_at: new Date(Date.now()) },
  });
}

export async function findById(id: string) {
  return await prisma.clients.findUnique({
    where: { id },
  });
}

export async function findByCode(code: string) {
  return await prisma.clients.findUnique({
    where: { secret: code },
  });
}
