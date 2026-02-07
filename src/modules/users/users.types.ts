import {
    CreateUserSchema,
    PublicUserSchema,
    UpdateUserSchema,
    UserIdParamSchema,
    UserSchema,
} from '@modules/users/users.schema';
import z from 'zod';

export type UserType = z.infer<typeof UserSchema>;
export type PublicUserType = z.infer<typeof PublicUserSchema>;
export type CreateUserType = z.infer<typeof CreateUserSchema>;
export type UpdateUserType = z.infer<typeof UpdateUserSchema>;
export type UserIdParamType = z.infer<typeof UserIdParamSchema>;
