import {
    deleteUserById,
    getAllUsers,
    getUserById,
    updateUser,
} from '@modules/users/users.controller';
import { Router } from 'express';

export const router = Router();

router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.delete('/users/:id', deleteUserById);
router.patch('/users/:id', updateUser);
