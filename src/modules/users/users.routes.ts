import { authenticate, authorize } from '@middlewares/auth';
import { schemaValidate } from '@middlewares/validate';
import {
  deleteUserById,
  getAllUsers,
  getUserById,
  updateUser,
} from '@modules/users/users.controller';
import {
  UpdateUserSchema,
  UserIdParamSchema,
} from '@modules/users/users.schema';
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

/**
 * Получить пользователя по ID
 *
 * Возвращает детальную информацию о пользователе по его UUID.
 * Любой авторизованный пользователь может получить информацию о любом пользователе.
 *
 * @openapi
 * /users/{path-id-string}:
 *   get:
 *     tags:
 *       - Users
 *     summary: Получить пользователя по ID
 *     description: |
 *       Возвращает полную информацию о пользователе по его уникальному идентификатору.
 *
 *       **Правила доступа:**
 *       - Требуется действительный JWT токен
 *       - Любой авторизованный пользователь может просматривать данные других пользователей
 *
 *       **Поля ответа:**
 *       - `id`: UUID пользователя
 *       - `email`: Email адрес
 *       - `name`: Имя (может быть null)
 *       - `isVerified`: Статус верификации email
 *       - `createdAt`: Дата регистрации
 *       - `updatedAt`: Дата последнего обновления
 *
 *       **Примечание:** Пароль пользователя никогда не включается в ответ
 *     parameters:
 *       - $ref: '#/components/parameters/path-id-string'
 *     responses:
 *       '200':
 *         description: Информация о пользователе успешно получена
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/User'
 *             example:
 *               success: true
 *               data:
 *                 id: "550e8400-e29b-41d4-a716-446655440002"
 *                 email: "user@example.com"
 *                 name: "John Doe"
 *                 isVerified: true
 *                 createdAt: "2024-01-15T10:30:00.000Z"
 *                 updatedAt: "2024-01-15T10:30:00.000Z"
 *       '401':
 *         $ref: '#/components/responses/UnauthorizedError'
 *       '404':
 *         $ref: '#/components/responses/NotFoundError'
 *       '500':
 *         description: Внутренняя ошибка сервера
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get(
  '/users/:id',
  schemaValidate({ params: UserIdParamSchema }),
  authenticate,
  getUserById,
);

/**
 * Удалить пользователя
 *
 * Безвозвратно удаляет пользователя и все связанные с ним данные.
 * Требуются права администратора.
 *
 * @openapi
 * /users/{path-id-string}:
 *   delete:
 *     tags:
 *       - Users
 *     summary: Удалить пользователя
 *     description: |
 *       Безвозвратно удаляет пользователя из системы вместе со всеми связанными данными:
 *       - Пользовательские роли
 *       - Refresh токены
 *       - Email verification токены
 *       - Password reset токены
 *       - OAuth authorization codes
 *
 *       **⚠️ Важное предупреждение:**
 *       - Операция необратимая
 *       - Каскадно удаляет все связанные данные
 *       - Требует роли администратора
 *
 *       **Права доступа:**
 *       - Только пользователи с ролью 'admin'
 *
 *       **Рекомендации:**
 *       - Используйте с осторожностью
 *       - Рассмотрите soft delete для продакшена
 *       - Добавьте confirmation диалог в UI
 *
 *       **Влияние на данные:**
 *       - Foreign key constraints сработают автоматически
 *       - Все связанные записи будут удалены
 *     parameters:
 *       - $ref: '#/components/parameters/path-id-string'
 *     responses:
 *       '200':
 *         description: Пользователь успешно удален
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *             example:
 *               success: true
 *               data:
 *                 id: "550e8400-e29b-41d4-a716-446655440002"
 *                 email: "deleted@example.com"
 *                 message: "User deleted successfully"
 *       '401':
 *         $ref: '#/components/responses/UnauthorizedError'
 *       '403':
 *         description: Недостаточно прав для удаления пользователей
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               success: false
 *               error:
 *                 code: "FORBIDDEN"
 *                 message: "Admin access required"
 *       '404':
 *         $ref: '#/components/responses/NotFoundError'
 *       '500':
 *         description: Внутренняя ошибка сервера
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.delete(
  '/users/:id',
  schemaValidate({ params: UserIdParamSchema }),
  authenticate,
  deleteUserById,
);

/**
 * Обновить данные пользователя
 *
 * Позволяет обновить email и статус верификации пользователя.
 * Любой авторизованный пользователь может обновлять любые данные (ограничение на уровне бизнес-логики).
 *
 * @swagger
 * /users/{path-id-string}:
 *   patch:
 *     tags:
 *       - Users
 *     summary: Обновить данные пользователя
 *     description: |
 *       Обновляет информацию о пользователе. Поддерживает частичное обновление (partial update).
 *
 *       **Обновляемые поля:**
 *       - email: Новый email адрес (проверяется на уникальность)
 *       - isEmailVerified: Статус верификации email
 *
 *       **Правила валидации:**
 *       - Email должен быть валидным форматом
 *       - Новый email не должен совпадать с существующим (кроме текущего)
 *
 *       **Права доступа:**
 *       - Требуется авторизация
 *       - Ограничения на уровне бизнес-логики
 *
 *       **Примечания:**
 *       - Поля являются опциональными, можно обновить только одно из них
 *       - Обновление email требует дополнительной проверки
 *     parameters:
 *       - $ref: '#/components/parameters/path-id-string'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserUpdateRequest'
 *           examples:
 *             update_email:
 *               summary: Обновление email
 *               value:
 *                 email: "newemail@example.com"
 *             verify_email:
 *               summary: Верификация email
 *               value:
 *                 isEmailVerified: true
 *             update_both:
 *               summary: Обновление обоих полей
 *               value:
 *                 email: "verified@example.com"
 *                 isEmailVerified: true
 *     responses:
 *       '200':
 *         description: Данные пользователя успешно обновлены
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/User'
 *             example:
 *               success: true
 *               data:
 *                 id: "550e8400-e29b-41d4-a716-446655440002"
 *                 email: "newemail@example.com"
 *                 name: "John Doe"
 *                 isVerified: true
 *                 createdAt: "2024-01-15T10:30:00Z"
 *                 updatedAt: "2024-01-16T15:45:00Z"
 *       '400':
 *         description: Ошибка валидации данных
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationError'
 *             examples:
 *               invalid_email:
 *                 summary: Невалидный email
 *                 value:
 *                   success: false
 *                   error:
 *                     code: "VALIDATION_ERROR"
 *                     message: "Invalid email format"
 *               email_exists:
 *                 summary: Email уже существует
 *                 value:
 *                   success: false
 *                   error:
 *                     code: "EMAIL_ALREADY_EXISTS"
 *                     message: "Email already in use"
 *       '401':
 *         $ref: '#/components/responses/UnauthorizedError'
 *       '404':
 *         $ref: '#/components/responses/NotFoundError'
 *       '409':
 *         $ref: '#/components/responses/ConflictError'
 *       '500':
 *         description: Внутренняя ошибка сервера
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.patch(
  '/users/:id',
  schemaValidate({ params: UserIdParamSchema, body: UpdateUserSchema }),
  authenticate,
  updateUser,
);
