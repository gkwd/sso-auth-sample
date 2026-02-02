import { authenticate, authorize } from '@middlewares/auth';
import {
    deleteUserById,
    getAllUsers,
    getUserById,
    updateUser,
} from '@modules/users/users.controller';
import { Router } from 'express';

export const router = Router();

/**
 *
 * @swagger
 * /users:
 *   get:
 *     tags:
 *       - Users
 *     summary: Получить всех пользователей
 *     description: |
 *       Возвращает полный список всех пользователей в системе.
 *       Требуется авторизация с ролью 'admin'.
 *
 *       **Важно:** Эндпоинт возвращает всех пользователей без пагинации.
 *       Используйте осторожно при большом количестве пользователей.
 *
 *       **Права доступа:** Только администраторы
 *
 *       **Использование:**
 *       - Административная панель
 *       - Экспорт данных пользователей
 *       - Статистика
 *     responses:
 *       '200':
 *         description: Список пользователей успешно получен
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/User'
 *                       description: Массив пользователей
 *             example:
 *               success: true
 *               data:
 *                 - id: "550e8400-e29b-41d4-a716-446655440001"
 *                   email: "admin@example.com"
 *                   name: "Admin User"
 *                   isVerified: true
 *                   createdAt: "2024-01-15T10:30:00.000Z"
 *                   updatedAt: "2024-01-15T10:30:00.000Z"
 *                 - id: "550e8400-e29b-41d4-a716-446655440002"
 *                   email: "user@example.com"
 *                   name: "Regular User"
 *                   isVerified: false
 *                   createdAt: "2024-01-16T14:20:00.000Z"
 *                   updatedAt: "2024-01-16T14:20:00.000Z"
 *       '401':
 *         $ref: '#/components/responses/UnauthorizedError'
 *       '403':
 *         $ref: '#/components/responses/ForbiddenError'
 *       '500':
 *         description: Внутренняя ошибка сервера
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               success: false
 *               error:
 *                 code: "INTERNAL_SERVER_ERROR"
 *                 message: "Internal server error"
 */
router.get('/users', authenticate, authorize('admin'), getAllUsers);
router.get('/users/:id', authenticate, getUserById);
router.delete('/users/:id', authenticate, deleteUserById);
router.patch('/users/:id', authenticate, updateUser);
