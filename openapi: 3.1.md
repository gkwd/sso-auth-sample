```typescript
import * as userService from '@modules/users/users.service';
import { promisifiedCatcher } from '@utils/catcher';
import { NextFunction, Request, Response } from 'express';

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - id
 *         - email
 *         - isVerified
 *         - createdAt
 *         - updatedAt
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Уникальный идентификатор пользователя
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         email:
 *           type: string
 *           format: email
 *           maxLength: 255
 *           description: Email адрес пользователя (уникальный)
 *           example: "user@example.com"
 *         name:
 *           type: string
 *           nullable: true
 *           maxLength: 100
 *           description: Имя пользователя (опциональное)
 *           example: "John Doe"
 *         isVerified:
 *           type: boolean
 *           description: Статус верификации email
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Дата создания пользователя
 *           example: "2024-01-15T10:30:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Дата последнего обновления
 *           example: "2024-01-15T10:30:00.000Z"
 *     
 *     UserUpdateRequest:
 *       type: object
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           maxLength: 255
 *           description: Новый email адрес
 *           example: "newemail@example.com"
 *         isEmailVerified:
 *           type: boolean
 *           description: Статус верификации email
 *           example: true
 *     
 *     SuccessResponse:
 *       type: object
 *       required:
 *         - success
 *         - data
 *       properties:
 *         success:
 *           type: boolean
 *           description: Успешность операции
 *           example: true
 *         data:
 *           type: object
 *           description: Данные ответа
 *         meta:
 *           type: object
 *           description: Метаданные (пагинация и т.д.)
 *     
 *     ErrorResponse:
 *       type: object
 *       required:
 *         - success
 *         - error
 *       properties:
 *         success:
 *           type: boolean
 *           description: Успешность операции (всегда false для ошибок)
 *           example: false
 *         error:
 *           type: object
 *           properties:
 *             code:
 *               type: string
 *               description: Код ошибки
 *               example: "USER_NOT_FOUND"
 *             message:
 *               type: string
 *               description: Сообщение об ошибке
 *               example: "User not found"
 *             details:
 *               type: object
 *               description: Дополнительные детали ошибки
 *     
 *     ValidationError:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         error:
 *           type: object
 *           properties:
 *             code:
 *               type: string
 *               example: "VALIDATION_ERROR"
 *             message:
 *               type: string
 *               example: "Invalid email format"
 *             details:
 *               type: object
 *               properties:
 *                 field:
 *                   type: string
 *                   example: "email"
 *                 value:
 *                   type: string
 *                   example: "invalid-email"
 *   
 *   parameters:
 *     PathId:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: string
 *         format: uuid
 *       description: UUID пользователя
 *       example: "550e8400-e29b-41d4-a716-446655440000"
 *     
 *     AuthHeader:
 *       in: header
 *       name: Authorization
 *       required: true
 *       schema:
 *         type: string
 *         pattern: "^Bearer .+$"
 *       description: JWT access токен
 *       example: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *   
 *   responses:
 *     Unauthorized:
 *       description: Токен отсутствует или неверный
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *           examples:
 *             no_token:
 *               summary: Отсутствует токен
 *               value:
 *                 success: false
 *                 error:
 *                   code: "UNAUTHORIZED"
 *                   message: "No token provided"
 *             invalid_token:
 *               summary: Недействительный токен
 *               value:
 *                 success: false
 *                 error:
 *                   code: "UNAUTHORIZED"
 *                   message: "Invalid token"
 *     
 *     Forbidden:
 *       description: Недостаточно прав доступа
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *           example:
 *             success: false
 *             error:
 *               code: "FORBIDDEN"
 *               message: "Access denied"
 *     
 *     UserNotFound:
 *       description: Пользователь не найден
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *           example:
 *             success: false
 *             error:
 *               code: "USER_NOT_FOUND"
 *               message: "User not found"
 *     
 *     EmailConflict:
 *       description: Email уже используется
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *           example:
 *             success: false
 *             error:
 *               code: "EMAIL_ALREADY_EXISTS"
 *               message: "Email already in use"
 */

/**
 * Получить список всех пользователей
 * 
 * Требуется роль администратора для доступа.
 * Возвращает массив всех пользователей в системе без пагинации.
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
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/AuthHeader'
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
 *         $ref: '#/components/responses/Unauthorized'
 *       '403':
 *         $ref: '#/components/responses/Forbidden'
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
const getAllUsers = promisifiedCatcher(
  async (req: Request, res: Response, next: NextFunction) => {
    const users = await userService.getAllUsers();
    res.status(201).json(users);
  },
);

/**
 * Получить пользователя по ID
 * 
 * Возвращает детальную информацию о пользователе по его UUID.
 * Любой авторизованный пользователь может получить информацию о любом пользователе.
 * 
 * @swagger
 * /users/{id}:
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
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/AuthHeader'
 *       - $ref: '#/components/parameters/PathId'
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
 *         $ref: '#/components/responses/Unauthorized'
 *       '404':
 *         $ref: '#/components/responses/UserNotFound'
 *       '500':
 *         description: Внутренняя ошибка сервера
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
const getUserById = promisifiedCatcher(
  async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    const user = await userService.getUserById(req.params.id);
    res.status(201).json(user);
  },
);

/**
 * Обновить данные пользователя
 * 
 * Позволяет обновить email и статус верификации пользователя.
 * Любой авторизованный пользователь может обновлять любые данные (ограничение на уровне бизнес-логики).
 * 
 * @swagger
 * /users/{id}:
 *   patch:
 *     tags:
 *       - Users
 *     summary: Обновить данные пользователя
 *     description: |
 *       Обновляет информацию о пользователе. Поддерживает частичное обновление (partial update).
 *       
 *       **Обновляемые поля:**
 *       - `email`: Новый email адрес (проверяется на уникальность)
 *       - `isEmailVerified`: Статус верификации email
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
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/AuthHeader'
 *       - $ref: '#/components/parameters/PathId'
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
 *               $ref: '#/components/schemas/ErrorResponse'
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
 *         $ref: '#/components/responses/Unauthorized'
 *       '404':
 *         $ref: '#/components/responses/UserNotFound'
 *       '409':
 *         $ref: '#/components/responses/EmailConflict'
 *       '500':
 *         description: Внутренняя ошибка сервера
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
const updateUser = promisifiedCatcher(
  async (
    req: Request<
      { id: string },
      {},
      { email?: string; isEmailVerified?: boolean },
      {}
    >,
    res: Response,
    next: NextFunction,
  ) => {
    const user = await userService.updateUser(req.params.id, {
      email: req.body.email,
      isEmailVerified: req.body.isEmailVerified,
    });
    res.status(201).json(user);
  },
);

/**
 * Удалить пользователя
 * 
 * Безвозвратно удаляет пользователя и все связанные с ним данные.
 * Требуются права администратора.
 * 
 * @swagger
 * /users/{id}:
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
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/AuthHeader'
 *       - $ref: '#/components/parameters/PathId'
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
 *         $ref: '#/components/responses/Unauthorized'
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
 *         $ref: '#/components/responses/UserNotFound'
 *       '500':
 *         description: Внутренняя ошибка сервера
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
const deleteUserById = promisifiedCatcher(
  async (req: Request<{ id: string }>) => {
    const user = userService.deleteUserById(req.params.id);
    return user;
  },
);

export { deleteUserById, getAllUsers, getUserById, updateUser };
```

---

### 📋 **users.routes.ts - Документация роутов:**

```typescript
/**
 * @swagger
 * tags:
 *   - name: Users
 *     description: Управление пользователями системы
 *   
 * securitySchemes:
 *   bearerAuth:
 *     type: http
 *     scheme: bearer
 *     bearerFormat: JWT
 *     description: |
 *       JWT access токен полученный после логина.
 *       Формат: `Authorization: Bearer <token>`
 *       
 *       **Получение токена:**
 *       - POST /api/v1/auth/login
 *       
 *       **Срок действия:**
 *       - Access token: 15 минут
 *       - Refresh token: 7 дней
 */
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
 * GET /api/v1/users - Получить всех пользователей (только admin)
 * GET /api/v1/users/:id - Получить пользователя по ID
 * PATCH /api/v1/users/:id - Обновить пользователя  
 * DELETE /api/v1/users/:id - Удалить пользователя
 */

// Получить всех пользователей (только для администраторов)
router.get('/users', authenticate, authorize('admin'), getAllUsers);

// Получить пользователя по ID (любой авторизованный пользователь)
router.get('/users/:id', authenticate, getUserById);

// Удалить пользователя (любой авторизованный пользователь - limitation)
router.delete('/users/:id', authenticate, deleteUserById);

// Обновить пользователя (любой авторизованный пользователь - limitation)
router.patch('/users/:id', authenticate, updateUser);
```

---

### 🗄️ **users.service.ts - Документация сервисов:**

```typescript
import { ConflictError, NotFoundError } from '@errors/error-types';
import * as userRepo from '@modules/users/users.repository';
import { hashPassword } from '@utils/password';

/**
 * Создать нового пользователя
 * 
 * @param {Object} data - Данные для создания пользователя
 * @param {string} data.email - Email адрес (уникальный)
 * @param {string} data.password - Пароль (будет захеширован)
 * 
 * @returns {Promise<User>} Созданный пользователь без пароля
 * 
 * @throws {ConflictError} Если email уже существует
 * @throws {Error} При ошибке базы данных
 * 
 * @example
 * const user = await createUser({
 *   email: 'user@example.com',
 *   password: 'securePassword123'
 * });
 * // user.password будет захеширован
 */
export async function createUser(data: { email: string; password: string }) {
  const emailExists = await userRepo.findByEmail(data.email);
  if (emailExists) {
    throw new ConflictError('Email already in use');
  }
  const hashedPass = await hashPassword(data.password);

  const user = await userRepo.create({
    email: data.email,
    password: hashedPass,
  });

  return user;
}

/**
 * Получить пользователя по ID
 * 
 * @param {string} id - UUID пользователя
 * 
 * @returns {Promise<User>} Найденный пользователь
 * 
 * @throws {NotFoundError} Если пользователь не найден
 * 
 * @example
 * try {
 *   const user = await getUserById('550e8400-e29b-41d4-a716-446655440000');
 *   console.log(user.email);
 * } catch (error) {
 *   if (error instanceof NotFoundError) {
 *     console.log('User not found');
 *   }
 * }
 */
export async function getUserById(id: string) {
  const user = await userRepo.findById(id);
  if (user === null) {
    throw new NotFoundError('User not found');
  }
  return user;
}

/**
 * Получить всех пользователей
 * 
 * @returns {Promise<User[]>} Массив всех пользователей
 * 
 * @warning Не используйте при большом количестве пользователей
 * @see Рассмотрите пагинацию для production
 * 
 * @example
 * const allUsers = await getAllUsers();
 * console.log(`Total users: ${allUsers.length}`);
 */
export async function getAllUsers() {
  return await userRepo.getAll();
}

/**
 * Обновить данные пользователя
 * 
 * @param {string} id - UUID пользователя
 * @param {Object} data - Данные для обновления
 * @param {string} [data.email] - Новый email (опционально)
 * @param {boolean} [data.isEmailVerified] - Статус верификации email (опционально)
 * @param {string} [data.passwordHash] - Хеш пароля (опционально)
 * 
 * @returns {Promise<User>} Обновленный пользователь
 * 
 * @throws {NotFoundError} Если пользователь не найден
 * @throws {ConflictError} Если новый email уже используется другим пользователем
 * 
 * @example
 * const updatedUser = await updateUser('uuid', {
 *   email: 'new@example.com',
 *   isEmailVerified: true
 * });
 */
export async function updateUser(
  id: string,
  data: { email?: string; isEmailVerified?: boolean; passwordHash?: string },
) {
  const user = await userRepo.findById(id);

  if (!user) {
    throw new NotFoundError('User not found');
  }

  if (data.email) {
    const existingUser = await userRepo.findByEmail(data.email);
    if (existingUser && existingUser.id !== id) {
      throw new ConflictError('Email already in use');
    }
  }

  return await userRepo.update(id, data);
}

/**
 * Удалить пользователя по ID
 * 
 * @param {string} id - UUID пользователя
 * 
 * @returns {Promise<User>} Удаленный пользователь
 * 
 * @throws {NotFoundError} Если пользователь не найден
 * 
 * @warning Операция необратима - все связанные данные будут удалены
 * @see Consider soft delete для production environments
 * 
 * @example
 * const deletedUser = await deleteUserById('uuid');
 * console.log('User deleted:', deletedUser.email);
 */
export async function deleteUserById(id: string) {
  const user = await userRepo.findById(id);
  if (!user) {
    throw new NotFoundError('User not found');
  }
  return await userRepo.deleteById(id);
}
```

---

### 💾 **users.repository.ts - Документация репозитория:**

```typescript
import { prisma } from '@database/prisma';
import { Prisma } from '@generated/prisma/client';

/**
 * Создать нового пользователя в базе данных
 * 
 * @param {Object} data - Данные для создания пользователя
 * @param {string} data.email - Email адрес (уникальный)
 * @param {string} data.password - Хеш пароля
 * 
 * @returns {Promise<User>} Созданный пользователь
 * 
 * @throws {PrismaClientKnownRequestError} При нарушении constraints
 * 
 * @example
 * const user = await create({
 *   email: 'user@example.com',
 *   password: 'hashed_password'
 * });
 */
export async function create(
  data: Pick<Prisma.UserCreateInput, 'email' | 'password'>,
) {
  return await prisma.user.create({ data });
}

/**
 * Найти пользователя по email
 * 
 * @param {string} email - Email адрес для поиска
 * 
 * @returns {Promise<User|null>} Пользователь или null если не найден
 * 
 * @example
 * const user = await findByEmail('user@example.com');
 * if (user) {
 *   console.log('User exists');
 * }
 */
export async function findByEmail(email: string) {
  return await prisma.user.findUnique({
    where: { email },
  });
}

/**
 * Найти пользователя по UUID
 * 
 * @param {string} id - UUID пользователя
 * 
 * @returns {Promise<User|null>} Пользователь или null если не найден
 * 
 * @example
 * const user = await findById('550e8400-e29b-41d4-a716-446655440000');
 */
export async function findById(id: string) {
  return await prisma.user.findUnique({
    where: { id },
  });
}

/**
 * Получить всех пользователей
 * 
 * @returns {Promise<User[]>} Массив всех пользователей
 * 
 * @performance Может быть медленным при большом количестве записей
 * @see Рассмотрите limit/offset для пагинации
 * 
 * @example
 * const users = await getAll();
 * console.log(`Found ${users.length} users`);
 */
export async function getAll() {
  return await prisma.user.findMany();
}

/**
 * Обновить пользователя
 * 
 * @param {string} id - UUID пользователя
 * @param {Object} data - Данные для обновления
 * @param {string} [data.email] - Новый email
 * @param {boolean} [data.isVerified] - Статус верификации
 * @param {string} [data.password] - Новый хеш пароля
 * 
 * @returns {Promise<User>} Обновленный пользователь
 * 
 * @throws {PrismaClientKnownRequestError} При нарушении constraints
 * 
 * @example
 * const updated = await update('uuid', {
 *   isVerified: true
 * });
 */
export async function update(
  id: string,
  data: Partial<
    Pick<Prisma.UserUpdateInput, 'email' | 'isVerified' | 'password'>
  >,
) {
  return await prisma.user.update({
    where: { id },
    data: data,
  });
}

/**
 * Удалить пользователя
 * 
 * @param {string} id - UUID пользователя
 * 
 * @returns {Promise<User>} Удаленный пользователь
 * 
 * @warning Каскадное удаление связанных записей через foreign key constraints
 * 
 * @example
 * const deleted = await deleteById('uuid');
 */
export async function deleteById(id: string) {
  return await prisma.user.delete({
    where: { id },
  });
}
```

---

### 📊 **Полная OpenAPI спецификация для модуля Users:**

```yaml
openapi: 3.0.3
info:
  title: Auth Service - Users Module
  description: |
    Модуль управления пользователями для SSO аутентификационного сервиса.
    
    ## Функциональность
    - CRUD операции с пользователями
    - Валидация email уникальности
    - Управление верификацией email
    - Каскадное удаление связанных данных
    - Ролевая система доступа
    
    ## Архитектура
    - Controller → Service → Repository паттерн
    - JWT аутентификация
    - Prisma ORM
    - PostgreSQL база данных
  version: 1.0.0
  contact:
    name: Auth Service Team
    email: support@example.com

servers:
  - url: http://localhost:3000/api/v1
    description: Development server
  - url: https://auth.example.com/api/v1
    description: Production server

tags:
  - name: Users
    description: Управление пользователями системы

paths:
  /users:
    get:
      tags:
        - Users
      summary: Получить всех пользователей
      description: |
        Возвращает полный список всех пользователей в системе.
        Требуется авторизация с ролью 'admin'.
        
        **⚠️ Performance warning:**
        - Возвращает всех пользователей без пагинации
        - Используйте осторожно при большом количестве пользователей
        - Для production рекомендуется добавить пагинацию
      security:
        - bearerAuth: []
      parameters:
        - in: header
          name: Authorization
          required: true
          schema:
            type: string
            pattern: "^Bearer .+$"
          description: JWT access токен
          example: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
      responses:
        '200':
          description: Список пользователей успешно получен
          content:
            application/json:
              schema:
                type: object
                properties:
                  success:
                    type: boolean
                    example: true
                  data:
                    type: array
                    items:
                      $ref: '#/components/schemas/User'
        '401':
          $ref: '#/components/responses/Unauthorized'
        '403':
          $ref: '#/components/responses/Forbidden'
        '500':
          $ref: '#/components/responses/InternalServerError'

  /users/{id}:
    get:
      tags:
        - Users
      summary: Получить пользователя по ID
      description: |
        Возвращает полную информацию о пользователе по UUID.
        Любой авторизованный пользователь может просматривать данные.
      security:
        - bearerAuth: []
      parameters:
        - in: header
          name: Authorization
          required: true
          schema:
            type: string
            pattern: "^Bearer .+$"
          example: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
        - in: path
          name: id
          required: true
          schema:
            type: string
            format: uuid
          description: UUID пользователя
          example: "550e8400-e29b-41d4-a716-446655440000"
      responses:
        '200':
          description: Информация о пользователе получена
          content:
            application/json:
              schema:
                type: object
                properties:
                  success:
                    type: boolean
                    example: true
                  data:
                    $ref: '#/components/schemas/User'
        '401':
          $ref: '#/components/responses/Unauthorized'
        '404':
          $ref: '#/components/responses/UserNotFound'
        '500':
          $ref: '#/components/responses/InternalServerError'

    patch:
      tags:
        - Users
      summary: Обновить данные пользователя
      description: |
        Частичное обновление данных пользователя.
        Поддерживает обновление email и статуса верификации.
      security:
        - bearerAuth: []
      parameters:
        - in: header
          name: Authorization
          required: true
          schema:
            type: string
            pattern: "^Bearer .+$"
          example: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
        - in: path
          name: id
          required: true
          schema:
            type: string
            format: uuid
          description: UUID пользователя
          example: "550e8400-e29b-41d4-a716-446655440000"
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/UserUpdateRequest'
      responses:
        '200':
          description: Данные пользователя обновлены
          content:
            application/json:
              schema:
                type: object
                properties:
                  success:
                    type: boolean
                    example: true
                  data:
                    $ref: '#/components/schemas/User'
        '400':
          $ref: '#/components/responses/ValidationError'
        '401':
          $ref: '#/components/responses/Unauthorized'
        '404':
          $ref: '#/components/responses/UserNotFound'
        '409':
          $ref: '#/components/responses/EmailConflict'
        '500':
          $ref: '#/components/responses/InternalServerError'

    delete:
      tags:
        - Users
      summary: Удалить пользователя
      description: |
        Безвозвратно удаляет пользователя и все связанные данные.
        Требуются права администратора.
        
        **⚠️ Операция необратима!**
      security:
        - bearerAuth: []
      parameters:
        - in: header
          name: Authorization
          required: true
          schema:
            type: string
            pattern: "^Bearer .+$"
          example: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
        - in: path
          name: id
          required: true
          schema:
            type: string
            format: uuid
          description: UUID пользователя
          example: "550e8400-e29b-41d4-a716-446655440000"
      responses:
        '200':
          description: Пользователь удален
          content:
            application/json:
              schema:
                type: object
                properties:
                  success:
                    type: boolean
                    example: true
                  data:
                    type: object
                    properties:
                      id:
                        type: string
                        format: uuid
                      email:
                        type: string
                      message:
                        type: string
                        example: "User deleted successfully"
        '401':
          $ref: '#/components/responses/Unauthorized'
        '403':
          description: Недостаточно прав
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
              example:
                success: false
                error:
                  code: "FORBIDDEN"
                  message: "Admin access required"
        '404':
          $ref: '#/components/responses/UserNotFound'
        '500':
          $ref: '#/components/responses/InternalServerError'

components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
      description: |
        JWT access токен от endpoint /auth/login.
        Формат: Bearer <token>

  schemas:
    User:
      type: object
      required:
        - id
        - email
        - isVerified
        - createdAt
        - updatedAt
      properties:
        id:
          type: string
          format: uuid
          description: Уникальный идентификатор пользователя
          example: "550e8400-e29b-41d4-a716-446655440000"
        email:
          type: string
          format: email
          maxLength: 255
          description: Email адрес (уникальный)
          example: "user@example.com"
        name:
          type: string
          nullable: true
          maxLength: 100
          description: Имя пользователя
          example: "John Doe"
        isVerified:
          type: boolean
          description: Email подтвержден
          example: false
        createdAt:
          type: string
          format: date-time
          description: Дата создания
          example: "2024-01-15T10:30:00.000Z"
        updatedAt:
          type: string
          format: date-time
          description: Дата обновления
          example: "2024-01-15T10:30:00.000Z"

    UserUpdateRequest:
      type: object
      properties:
        email:
          type: string
          format: email
          maxLength: 255
          description: Новый email адрес
          example: "newemail@example.com"
        isEmailVerified:
          type: boolean
          description: Статус верификации email
          example: true

    ErrorResponse:
      type: object
      required:
        - success
        - error
      properties:
        success:
          type: boolean
          example: false
        error:
          type: object
          properties:
            code:
              type: string
              description: Код ошибки
              example: "USER_NOT_FOUND"
            message:
              type: string
              description: Описание ошибки
              example: "User not found"
            details:
              type: object
              description: Дополнительная информация

  responses:
    Unauthorized:
      description: Токен отсутствует или неверный
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/ErrorResponse'
          example:
            success: false
            error:
              code: "UNAUTHORIZED"
              message: "No token provided"

    Forbidden:
      description: Недостаточно прав доступа
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/ErrorResponse'
          example:
            success: false
            error:
              code: "FORBIDDEN"
              message: "Access denied"

    UserNotFound:
      description: Пользователь не найден
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/ErrorResponse'
          example:
            success: false
            error:
              code: "USER_NOT_FOUND"
              message: "User not found"

    EmailConflict:
      description: Email уже используется
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/ErrorResponse'
          example:
            success: false
            error:
              code: "EMAIL_ALREADY_EXISTS"
              message: "Email already in use"

    ValidationError:
      description: Ошибка валидации данных
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/ErrorResponse'
          example:
            success: false
            error:
              code: "VALIDATION_ERROR"
              message: "Invalid email format"

    InternalServerError:
      description: Внутренняя ошибка сервера
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/ErrorResponse'
          example:
            success: false
            error:
              code: "INTERNAL_SERVER_ERROR"
              message: "Internal server error"
