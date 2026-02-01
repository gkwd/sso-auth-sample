import { authenticate, authorize } from '@middlewares/auth';
import {
    assignRoleToUser,
    deleteAllRoleFromUser,
    deleteRoleFromUser,
    getAllRolesOfUser,
    getAllUsersOfRole,
} from '@modules/user-roles/user-roles.controller';
import { Router } from 'express';

export const router = Router();

router.post(
  '/user-roles/:userId/roles',
  authenticate,
  authorize('admin'),
  assignRoleToUser,
);
router.delete(
  '/user-roles/:userId/roles/:roleId',
  authenticate,
  authorize('admin'),
  deleteRoleFromUser,
);
router.delete(
  '/users/:userId/roles/',
  authenticate,
  authorize('admin'),
  deleteAllRoleFromUser,
);
router.get('/user-roles/:userId/roles', authenticate, getAllRolesOfUser);
router.get(
  '/user-roles/:roleId/users',
  authenticate,
  authorize('admin'),
  getAllUsersOfRole,
);
