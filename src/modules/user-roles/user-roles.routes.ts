import {
    assignRoleToUser,
    deleteAllRoleFromUser,
    deleteRoleFromUser,
    getAllRolesOfUser,
    getAllUsersOfRole,
} from '@modules/user-roles/user-roles.controller';
import { Router } from 'express';

export const router = Router();

router.post('/user-roles/:userId/roles', assignRoleToUser);
router.delete('/user-roles/:userId/roles/:roleId', deleteRoleFromUser);
router.delete('/users/:userId/roles/', deleteAllRoleFromUser);
router.get('/user-roles/:userId/roles', getAllRolesOfUser);
router.get('/user-roles/:roleId/users', getAllUsersOfRole);
