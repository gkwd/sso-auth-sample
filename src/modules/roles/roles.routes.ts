import { authenticate, authorize } from '@middlewares/auth';
import {
    createRole,
    deleteRole,
    getAllRoles,
    getRoleById,
    getRoleByName,
    updateRole,
} from '@modules/roles/roles.controller';
import { Router } from 'express';

export const router = Router();

router.get('/roles', authenticate, authorize('admin'), getAllRoles);
router.get('/roles/:id', authenticate, getRoleById);
router.get('/roles/:name', authenticate, getRoleByName);

router.post('/roles', authenticate, authorize('admin'), createRole);
router.patch('/roles/:id', authenticate, authorize('admin'), updateRole);
router.delete('/roles/:id', authenticate, authorize('admin'), deleteRole);
