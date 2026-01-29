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

router.get('/roles', getAllRoles);
router.get('/roles/:id', getRoleById);
router.get('/roles/:name', getRoleByName);

router.post('/roles', createRole);
router.patch('/roles/:id', updateRole);
router.delete('/roles/:id', deleteRole);
