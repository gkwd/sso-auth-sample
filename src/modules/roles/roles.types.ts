import {
    createRoleSchema,
    roleIdParamSchema,
    roleSchema,
    updateRoleSchema,
} from '@modules/roles/roles.schema';
import z from 'zod';

export type Role = z.infer<typeof roleSchema>;
export type CreateRoleInput = z.infer<typeof createRoleSchema>;
export type UpdateRoleInput = z.infer<typeof updateRoleSchema>;
export type RoleIdParam = z.infer<typeof roleIdParamSchema>;
