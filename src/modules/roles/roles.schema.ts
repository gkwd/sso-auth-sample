import { z } from 'zod';

export const roleSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  description: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createRoleSchema = z.object({
  name: z.string().min(1).max(50),
  description: z.string().max(255).optional(),
});

export const updateRoleSchema = z
  .object({
    name: z.string().min(1).max(50).optional(),
    description: z.string().max(255).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export const roleIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const roleNameParamSchema = z.object({
  name: z.string().min(1).max(50),
});
