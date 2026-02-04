import { authenticate, authorize } from '@middlewares/auth';
import { schemaValidate } from '@middlewares/validate';
import {
    createRole,
    deleteRole,
    getAllRoles,
    getRoleById,
    getRoleByName,
    updateRole,
} from '@modules/roles/roles.controller';
import {
    createRoleSchema,
    roleIdParamSchema,
    roleNameParamSchema,
} from '@modules/roles/roles.schema';
import { Router } from 'express';

export const router = Router();

router.get('/roles', authenticate, authorize('admin'), getAllRoles);
router.get(
  '/roles/:id',
  authenticate,
  schemaValidate({
    params: roleIdParamSchema,
  }),
  getRoleById,
);
router.get(
  '/roles/:name',
  authenticate,
  schemaValidate({
    params: roleNameParamSchema,
  }),
  getRoleByName,
);

router.post(
  '/roles',
  authenticate,
  authorize('admin'),
  schemaValidate({
    body: createRoleSchema,
  }),
  createRole,
);

router.patch(
  '/roles/:id',
  authenticate,
  authorize('admin'),
  schemaValidate({
    params: roleIdParamSchema,
    body: createRoleSchema,
  }),
  updateRole,
);
router.delete(
  '/roles/:id',
  authenticate,
  authorize('admin'),
  schemaValidate({
    params: roleIdParamSchema,
  }),
  deleteRole,
);
