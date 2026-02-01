import { authenticate, authorize } from '@middlewares/auth';
import {
    deleteUserById,
    getAllUsers,
    getUserById,
    updateUser,
} from '@modules/users/users.controller';
import { Router } from 'express';

export const router = Router();

router.get('/users', authenticate, authorize('admin'), getAllUsers);
router.get('/users/:id', authenticate, getUserById);
router.delete('/users/:id', authenticate, deleteUserById);
router.patch('/users/:id', authenticate, updateUser);
