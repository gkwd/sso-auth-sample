import {
    createUserSchema,
    updateUserSchema,
    userIdParamSchema,
    userSchema,
} from '@modules/users/users.schema';
import z from 'zod';

export type User = z.infer<typeof userSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type UserIdParam = z.infer<typeof userIdParamSchema>;
