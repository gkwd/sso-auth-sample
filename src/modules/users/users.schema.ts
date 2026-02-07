import { z } from 'zod';

export const UserSchema = z.object({
  id: z.uuid(),
  email: z.email().max(255).trim().toLowerCase(),
  name: z.string().trim().min(3).max(255).optional(),
  password: z.string().min(1),
  isVerified: z.boolean().default(false),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const PasswordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(100, 'Password must not exceed 100 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(
    /[^A-Za-z0-9]/,
    'Password must contain at least one special character',
  );

export const PasswordWithConfirmSchema = z
  .object({
    password: PasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const PublicUserSchema = UserSchema.omit({ password: true });

export const UpdateUserSchema = UserSchema.pick({
  email: true,
  isVerified: true,
  name: true,
})
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  })
  .partial()
  .readonly();

export const UserIdParamSchema = UserSchema.pick({ id: true }).readonly();

export const CreateUserSchema = UserSchema.pick({ email: true })
  .extend({
    password: PasswordSchema,
  })
  .required()
  .readonly();
