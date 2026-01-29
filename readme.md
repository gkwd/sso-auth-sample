# Backend API Documentation

## Project Definition

- **Project name**: Auth Service
- **Domain / Purpose**: Сервис аутентификации и авторизации для использования как SSO в pet-проектах
- **Target users**: Individual users
- **Core entities**: user, role (permission планируется после MVP)

---

## General Guidelines

Backend API для pet-проекта production-quality уровня.

**Цель**: Полная, детальная документация API как основа для прямой имплементации.

**Подход**:

- Заполнены недостающие детали на основе best practices
- Применены стандартные backend паттерны
- Избегаем overengineering для MVP
- Non-critical фичи перенесены в секцию Advices & Optimization
- Сохранена структура документа

**Primary tech**: JavaScript/TypeScript + Node.js ecosystem

---

## Backend Scope

**API отвечает за**:

- Data persistence
- Business rules
- Authorization и access control
- Data validation

**API НЕ отвечает за**:

- UI/presentation logic
- Client-side state
- Frontend-specific concerns

---

## MVP Guidelines

- Фокус на essential функциональности
- Clarity > abstraction
- Полезные non-MVP фичи кратко упомянуты в Advices & Optimization

---

## Domain Assumptions

**Основные предположения для MVP**:

1. **Single-tenant архитектура** - каждый user независимый, нет organizations/workspaces
2. **Email как primary identifier** - уникальный, используется для логина
3. **JWT-based authentication** - stateless, без session storage
4. **Role-based access** - простая модель: user может иметь одну или несколько ролей
5. **Password-based auth** - email + password (OAuth после MVP)
6. **Email verification** - опциональная, но рекомендуемая
7. **Token refresh strategy** - короткоживущий access token + долгоживущий refresh token

---

## Features

### 1. Authentication & Authorization

**В MVP**:

- User registration (email + password)
- User login (JWT токены)
- Token refresh
- Logout
- Password reset flow (email-based)
- Email verification

**Не в MVP** (см. Advices & Optimization):

- OAuth providers (Google, GitHub)
- 2FA/MFA
- Social login
- SSO integration с внешними сервисами

### 2. User Management

**В MVP**:

- Получение текущего пользователя
- Обновление профиля пользователя
- Смена пароля

**Не в MVP**:

- Admin панель для управления users
- User deactivation/deletion
- User search/filtering

### 3. Role Management

**В MVP**:

- Назначение ролей пользователю
- Получение ролей пользователя
- Базовые роли: user, admin

**Не в MVP**:

- Динамическое создание ролей
- Permission-based access (будет после MVP)
- Role hierarchy

### 4. Security Features

**В MVP**:

- Password hashing (bcrypt)
- JWT token validation
- Rate limiting на auth endpoints
- CORS configuration

**Не в MVP**:

- IP whitelisting
- Device tracking
- Suspicious activity detection

---

## Tech Stack

### Runtime & Framework

- **Node.js** (LTS 20.x): Стабильная версия с долгосрочной поддержкой
- **Express.js**: Легковесный, проверенный временем framework
- **TypeScript**: Type safety, лучший DX

### Database

- **PostgreSQL**: Надежная реляционная БД, хорошая поддержка constraints
- **node-postgres (pg)**: Native PostgreSQL client
- **migrations**: db-migrate или простые SQL файлы

### Authentication

- **jsonwebtoken**: JWT generation/validation
- **bcrypt**: Password hashing
- **crypto**: Token generation для email verification/password reset

### Validation

- **zod**: Type-safe schema validation, отличная интеграция с TypeScript

### Security

- **helmet**: Security headers
- **cors**: Cross-Origin Resource Sharing
- **express-rate-limit**: Rate limiting

### Development

- **nodemon**: Auto-restart при разработке
- **dotenv**: Environment variables
- **eslint + prettier**: Code quality

**Обоснование**:

- Express выбран из-за простоты и большого community
- PostgreSQL дает ACID guarantees и good constraints support
- JWT для stateless auth (масштабируемость)
- Zod для runtime validation + type inference

---

## Project Structure

```
auth-service/
├── package.json
├── tsconfig.json
├── .env.example
├── .eslintrc.js
├── .prettierrc
├── README.md
├── src/
│   ├── server.js                 # Entry point
│   ├── app.js                    # Express app setup
│   ├── config/
│   │   ├── database.js           # DB connection config
│   │   └── env.js                # Environment variables
│   ├── middlewares/
│   │   ├── auth.js               # JWT verification
│   │   ├── validate.js           # Zod validation middleware
│   │   ├── errorHandler.js       # Global error handler
│   │   └── rateLimiter.js        # Rate limiting
│   ├── utils/
│   │   ├── jwt.js                # JWT helpers
│   │   ├── password.js           # Password hashing/comparison
│   │   ├── email.js              # Email sending (stub для MVP)
│   │   └── errors.js             # Custom error classes
│   ├── db/
│   │   ├── migrations/           # SQL migration files
│   │   └── schema.sql            # Initial schema
│   └── modules/
│       ├── auth/
│       │   ├── controller.js     # Auth endpoints handlers
│       │   ├── service.js        # Business logic
│       │   ├── repository.js     # DB queries
│       │   ├── routes.js         # Route definitions
│       │   └── schemas.js        # Zod validation schemas
│       ├── users/
│       │   ├── controller.js
│       │   ├── service.js
│       │   ├── repository.js
│       │   ├── routes.js
│       │   └── schemas.js
│       └── roles/
│           ├── controller.js
│           ├── service.js
│           ├── repository.js
│           ├── routes.js
│           └── schemas.js
```

**Responsibilities**:

- **server.js**: Запускает HTTP server, подключается к БД
- **app.js**: Настройка Express (middlewares, routes, error handling)
- **config/**: Конфигурация (DB, env vars)
- **middlewares/**: Reusable middleware functions
- **utils/**: Helper functions (JWT, password, email)
- **db/**: Database migrations и schema
- **modules/**: Feature-based модули (controller → service → repository pattern)

---

## API Docs

### Base API URL

```
/api/v1
```

**Versioning strategy**: URL-based (`/api/v1`, `/api/v2`). При breaking changes создается новая версия.

### Response Format Standard

**Successful response**:

```json
{
  "success": true,
  "data": {
    /* response data */
  }
}
```

**Error response**:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {} // Optional, additional error info
  }
}
```

**Pagination format** (для list endpoints):

```json
{
  "success": true,
  "data": {
    "items": [],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  }
}
```

---

### Endpoints

#### 1. Register User

**Name**: Register
**Description**: Создание нового пользователя
**Method & Endpoint**: `POST /api/v1/auth/register`
**Authentication required**: No

**Request**:

- Body:

```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Success response**:

- Status: `201 Created`
- Body:

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "isEmailVerified": false,
      "createdAt": "2026-01-29T12:00:00Z"
    },
    "message": "Registration successful. Please verify your email."
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description                                         |
| ------ | --------------------- | --------------------------------------------------- |
| 400    | INVALID_INPUT         | Validation failed (email format, password strength) |
| 409    | EMAIL_ALREADY_EXISTS  | User with this email already exists                 |
| 429    | RATE_LIMIT_EXCEEDED   | Too many registration attempts                      |
| 500    | INTERNAL_SERVER_ERROR | Server error                                        |

**Example request**:

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123",
    "name": "John Doe"
  }'
```

---

#### 2. Login

**Name**: Login
**Description**: Аутентификация пользователя, получение JWT токенов
**Method & Endpoint**: `POST /api/v1/auth/login`
**Authentication required**: No

**Request**:

- Body:

```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "roles": ["user"]
    }
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description               |
| ------ | --------------------- | ------------------------- |
| 400    | INVALID_INPUT         | Missing email or password |
| 401    | INVALID_CREDENTIALS   | Wrong email or password   |
| 429    | RATE_LIMIT_EXCEEDED   | Too many login attempts   |
| 500    | INTERNAL_SERVER_ERROR | Server error              |

**Example request**:

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }'
```

---

#### 3. Refresh Token

**Name**: Refresh Token
**Description**: Получение нового access token используя refresh token
**Method & Endpoint**: `POST /api/v1/auth/refresh`
**Authentication required**: No (но нужен valid refresh token)

**Request**:

- Body:

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description              |
| ------ | --------------------- | ------------------------ |
| 400    | INVALID_INPUT         | Missing refresh token    |
| 401    | INVALID_TOKEN         | Token expired or invalid |
| 500    | INTERNAL_SERVER_ERROR | Server error             |

---

#### 4. Logout

**Name**: Logout
**Description**: Инвалидация refresh token
**Method & Endpoint**: `POST /api/v1/auth/logout`
**Authentication required**: Yes (Bearer token)

**Request**:

- Headers:

```
Authorization: Bearer <accessToken>
```

- Body:

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "message": "Logged out successfully"
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description                     |
| ------ | --------------------- | ------------------------------- |
| 401    | UNAUTHORIZED          | Missing or invalid access token |
| 500    | INTERNAL_SERVER_ERROR | Server error                    |

**Note**: Для MVP logout просто возвращает success. Token blacklisting можно добавить после MVP (см. Advices & Optimization).

---

#### 5. Request Password Reset

**Name**: Request Password Reset
**Description**: Отправка email с ссылкой для сброса пароля
**Method & Endpoint**: `POST /api/v1/auth/forgot-password`
**Authentication required**: No

**Request**:

- Body:

```json
{
  "email": "user@example.com"
}
```

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "message": "If the email exists, a password reset link has been sent."
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description          |
| ------ | --------------------- | -------------------- |
| 400    | INVALID_INPUT         | Invalid email format |
| 429    | RATE_LIMIT_EXCEEDED   | Too many requests    |
| 500    | INTERNAL_SERVER_ERROR | Server error         |

**Note**: Всегда возвращает success даже если email не найден (security best practice против email enumeration).

---

#### 6. Reset Password

**Name**: Reset Password
**Description**: Установка нового пароля используя reset token
**Method & Endpoint**: `POST /api/v1/auth/reset-password`
**Authentication required**: No

**Request**:

- Body:

```json
{
  "token": "reset-token-from-email",
  "newPassword": "newSecurePassword123"
}
```

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "message": "Password has been reset successfully"
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description              |
| ------ | --------------------- | ------------------------ |
| 400    | INVALID_INPUT         | Validation failed        |
| 400    | INVALID_TOKEN         | Token expired or invalid |
| 500    | INTERNAL_SERVER_ERROR | Server error             |

---

#### 7. Verify Email

**Name**: Verify Email
**Description**: Подтверждение email адреса
**Method & Endpoint**: `GET /api/v1/auth/verify-email?token=<token>`
**Authentication required**: No

**Request**:

- Query params:
  - `token` (required): Email verification token

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "message": "Email verified successfully"
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description              |
| ------ | --------------------- | ------------------------ |
| 400    | INVALID_TOKEN         | Token expired or invalid |
| 404    | USER_NOT_FOUND        | User not found           |
| 500    | INTERNAL_SERVER_ERROR | Server error             |

---

#### 8. Resend Verification Email

**Name**: Resend Verification Email
**Description**: Повторная отправка email для верификации
**Method & Endpoint**: `POST /api/v1/auth/resend-verification`
**Authentication required**: Yes

**Request**:

- Headers:

```
Authorization: Bearer <accessToken>
```

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "message": "Verification email sent"
  }
}
```

**Possible error responses**:

| Status | Error Code             | Description              |
| ------ | ---------------------- | ------------------------ |
| 401    | UNAUTHORIZED           | Missing or invalid token |
| 400    | EMAIL_ALREADY_VERIFIED | Email already verified   |
| 429    | RATE_LIMIT_EXCEEDED    | Too many requests        |
| 500    | INTERNAL_SERVER_ERROR  | Server error             |

---

#### 9. Get Current User

**Name**: Get Current User
**Description**: Получение информации о текущем пользователе
**Method & Endpoint**: `GET /api/v1/users/me`
**Authentication required**: Yes

**Request**:

- Headers:

```
Authorization: Bearer <accessToken>
```

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "isEmailVerified": true,
      "roles": ["user"],
      "createdAt": "2026-01-29T12:00:00Z",
      "updatedAt": "2026-01-29T12:00:00Z"
    }
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description              |
| ------ | --------------------- | ------------------------ |
| 401    | UNAUTHORIZED          | Missing or invalid token |
| 404    | USER_NOT_FOUND        | User not found           |
| 500    | INTERNAL_SERVER_ERROR | Server error             |

---

#### 10. Update User Profile

**Name**: Update Profile
**Description**: Обновление профиля пользователя
**Method & Endpoint**: `PATCH /api/v1/users/me`
**Authentication required**: Yes

**Request**:

- Headers:

```
Authorization: Bearer <accessToken>
```

- Body:

```json
{
  "name": "John Updated Doe"
}
```

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Updated Doe",
      "isEmailVerified": true,
      "roles": ["user"],
      "updatedAt": "2026-01-29T13:00:00Z"
    }
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description              |
| ------ | --------------------- | ------------------------ |
| 400    | INVALID_INPUT         | Validation failed        |
| 401    | UNAUTHORIZED          | Missing or invalid token |
| 404    | USER_NOT_FOUND        | User not found           |
| 500    | INTERNAL_SERVER_ERROR | Server error             |

**Note**: Для MVP можно обновить только `name`. Email изменение требует дополнительной верификации (после MVP).

---

#### 11. Change Password

**Name**: Change Password
**Description**: Смена пароля для авторизованного пользователя
**Method & Endpoint**: `POST /api/v1/users/me/change-password`
**Authentication required**: Yes

**Request**:

- Headers:

```
Authorization: Bearer <accessToken>
```

- Body:

```json
{
  "currentPassword": "oldPassword123",
  "newPassword": "newSecurePassword123"
}
```

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "message": "Password changed successfully"
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description                   |
| ------ | --------------------- | ----------------------------- |
| 400    | INVALID_INPUT         | Validation failed             |
| 401    | UNAUTHORIZED          | Missing or invalid token      |
| 401    | INVALID_PASSWORD      | Current password is incorrect |
| 500    | INTERNAL_SERVER_ERROR | Server error                  |

---

#### 12. Assign Role to User (Admin)

**Name**: Assign Role
**Description**: Назначение роли пользователю (только для admin)
**Method & Endpoint**: `POST /api/v1/users/:userId/roles`
**Authentication required**: Yes (admin role required)

**Request**:

- Headers:

```
Authorization: Bearer <accessToken>
```

- Params:
  - `userId`: UUID пользователя
- Body:

```json
{
  "roleId": "role-uuid"
}
```

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "message": "Role assigned successfully"
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description                |
| ------ | --------------------- | -------------------------- |
| 400    | INVALID_INPUT         | Invalid userId or roleId   |
| 401    | UNAUTHORIZED          | Missing or invalid token   |
| 403    | FORBIDDEN             | User is not admin          |
| 404    | USER_NOT_FOUND        | User not found             |
| 404    | ROLE_NOT_FOUND        | Role not found             |
| 409    | ROLE_ALREADY_ASSIGNED | User already has this role |
| 500    | INTERNAL_SERVER_ERROR | Server error               |

---

#### 13. Remove Role from User (Admin)

**Name**: Remove Role
**Description**: Удаление роли у пользователя (только для admin)
**Method & Endpoint**: `DELETE /api/v1/users/:userId/roles/:roleId`
**Authentication required**: Yes (admin role required)

**Request**:

- Headers:

```
Authorization: Bearer <accessToken>
```

- Params:
  - `userId`: UUID пользователя
  - `roleId`: UUID роли

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "message": "Role removed successfully"
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description                    |
| ------ | --------------------- | ------------------------------ |
| 400    | INVALID_INPUT         | Invalid userId or roleId       |
| 401    | UNAUTHORIZED          | Missing or invalid token       |
| 403    | FORBIDDEN             | User is not admin              |
| 404    | USER_NOT_FOUND        | User not found                 |
| 404    | ROLE_NOT_FOUND        | Role not found or not assigned |
| 500    | INTERNAL_SERVER_ERROR | Server error                   |

---

#### 14. Get All Roles

**Name**: Get Roles
**Description**: Получение списка всех ролей
**Method & Endpoint**: `GET /api/v1/roles`
**Authentication required**: Yes (admin role required)

**Request**:

- Headers:

```
Authorization: Bearer <accessToken>
```

**Success response**:

- Status: `200 OK`
- Body:

```json
{
  "success": true,
  "data": {
    "roles": [
      {
        "id": "uuid-1",
        "name": "user",
        "description": "Regular user role"
      },
      {
        "id": "uuid-2",
        "name": "admin",
        "description": "Administrator role"
      }
    ]
  }
}
```

**Possible error responses**:

| Status | Error Code            | Description              |
| ------ | --------------------- | ------------------------ |
| 401    | UNAUTHORIZED          | Missing or invalid token |
| 403    | FORBIDDEN             | User is not admin        |
| 500    | INTERNAL_SERVER_ERROR | Server error             |

---

## Features Description and Options

### Authentication Flow

**Registration**:

1. User отправляет email + password + name
2. Валидация:
   - Email: стандартный email format
   - Password: минимум 8 символов, хотя бы 1 буква и 1 цифра
   - Name: 1-100 символов
3. Проверка уникальности email
4. Хэширование пароля (bcrypt, rounds=10)
5. Создание user в БД
6. Генерация email verification token (опционально для MVP)
7. Отправка verification email (stub для MVP)
8. Возврат user без токенов (пользователь должен залогиниться)

**Login**:

1. User отправляет email + password
2. Поиск user по email
3. Сравнение паролей (bcrypt.compare)
4. Генерация JWT токенов:
   - Access token: expires in 15 minutes, содержит userId, email, roles
   - Refresh token: expires in 7 days, содержит userId, tokenId (для инвалидации)
5. Сохранение refresh token в БД (для logout и revocation)
6. Возврат обоих токенов + user info

**Token Refresh**:

1. Client отправляет refresh token
2. Валидация refresh token (signature + expiry)
3. Проверка в БД (не revoked)
4. Генерация нового access token
5. (Опционально) Rotation: генерация нового refresh token, инвалидация старого
6. Возврат новых токенов

**Logout**:

1. Client отправляет refresh token
2. Инвалидация refresh token в БД (пометка как revoked)
3. Access token остается валидным до истечения (15 min)

### Password Reset Flow

1. User запрашивает reset (отправляет email)
2. Генерация reset token (crypto.randomBytes, 32 bytes)
3. Сохранение token hash + expiry (1 hour) в БД
4. Отправка email с ссылкой: `/reset-password?token=<token>`
5. User кликает ссылку, вводит новый пароль
6. Валидация token (expiry + существование в БД)
7. Хэширование нового пароля
8. Обновление пароля в БД
9. Удаление reset token из БД
10. Инвалидация всех refresh tokens пользователя (force re-login)

### Email Verification Flow

1. При регистрации генерируется verification token
2. Отправка email с ссылкой: `/verify-email?token=<token>`
3. User кликает ссылку
4. Валидация token
5. Установка `isEmailVerified = true` в БД
6. Удаление verification token

**MVP behavior**: Email verification опциональна, пользователь может пользоваться сервисом без верификации. После MVP можно добавить ограничения для unverified users.

### Validation Rules

**Email**:

- Required
- Должен соответствовать стандартному email формату
- Case-insensitive (приводится к lowercase перед сохранением)
- Максимум 255 символов

**Password**:

- Required
- Минимум 8 символов
- Максимум 128 символов
- Должен содержать:
  - Минимум 1 букву (a-z, A-Z)
  - Минимум 1 цифру (0-9)
- Не должен содержать пробелы

**Name**:

- Required
- 1-100 символов
- Может содержать буквы, цифры, пробелы, дефисы

**JWT Tokens**:

- Access token: 15 minutes TTL
- Refresh token: 7 days TTL
- Algorithm: HS256
- Secret: хранится в environment variable

### Rate Limiting

**Auth endpoints**:

- `/auth/register`: 5 requests per 15 minutes per IP
- `/auth/login`: 10 requests per 15 minutes per IP
- `/auth/forgot-password`: 3 requests per hour per IP
- `/auth/resend-verification`: 3 requests per hour per user

**Other endpoints**: 100 requests per 15 minutes per user

**Note**: Rate limiting по IP для публичных endpoints, по userId для authenticated endpoints.

### Authorization Rules

**Roles**:

- `user`: Default role, назначается при регистрации
- `admin`: Может управлять ролями других пользователей

**Access control**:

- Все `/api/v1/users/me/*` endpoints требуют authentication
- Endpoints `/api/v1/users/:userId/roles/*` требуют admin role
- Endpoint `/api/v1/roles` требует admin role

**Middleware chain**:

1. `auth.verifyToken` - проверка JWT, добавление `req.user`
2. `auth.requireRole(['admin'])` - проверка роли

### Edge Cases

**Concurrent login**:

- Пользователь может быть залогинен с нескольких устройств
- Каждый login создает новый refresh token
- Logout инвалидирует только указанный refresh token

**Password reset with active sessions**:

- После reset все refresh tokens инвалидируются
- User должен re-login на всех устройствах

**Email change** (не в MVP):

- Требует верификации нового email
- Старый email остается активным до подтверждения нового

**Token expiry**:

- Expired access token → client должен использовать refresh token
- Expired refresh token → client должен re-login
- Invalid token → 401 error

**Database constraints**:

- Email должен быть unique (DB constraint)
- Role name должен быть unique
- User может иметь несколько ролей (many-to-many)

---

## DB Schema

### Table: users

**Description**: Хранение информации о пользователях

| Column                     | Type         | Constraints             | Description               |
| -------------------------- | ------------ | ----------------------- | ------------------------- |
| id                         | UUID         | PRIMARY KEY             | User ID                   |
| email                      | VARCHAR(255) | UNIQUE, NOT NULL        | Email (lowercase)         |
| password_hash              | VARCHAR(255) | NOT NULL                | Bcrypt hash               |
| name                       | VARCHAR(100) | NOT NULL                | User display name         |
| is_email_verified          | BOOLEAN      | NOT NULL, DEFAULT false | Email verification status |
| email_verification_token   | VARCHAR(255) | NULL                    | Verification token        |
| email_verification_expires | TIMESTAMP    | NULL                    | Token expiry              |
| password_reset_token       | VARCHAR(255) | NULL                    | Reset token hash          |
| password_reset_expires     | TIMESTAMP    | NULL                    | Reset token expiry        |
| created_at                 | TIMESTAMP    | NOT NULL, DEFAULT NOW() | Creation timestamp        |
| updated_at                 | TIMESTAMP    | NOT NULL, DEFAULT NOW() | Update timestamp          |

**Indexes**:

- `idx_users_email` on (email) - для быстрого поиска по email
- `idx_users_email_verification_token` on (email_verification_token) - для верификации
- `idx_users_password_reset_token` on (password_reset_token) - для reset flow

**Constraints**:

- `email` должен быть valid email format (check constraint)
- `email` unique constraint

---

### Table: roles

**Description**: Доступные роли в системе

| Column      | Type         | Constraints             | Description             |
| ----------- | ------------ | ----------------------- | ----------------------- |
| id          | UUID         | PRIMARY KEY             | Role ID                 |
| name        | VARCHAR(50)  | UNIQUE, NOT NULL        | Role name (user, admin) |
| description | VARCHAR(255) | NULL                    | Role description        |
| created_at  | TIMESTAMP    | NOT NULL, DEFAULT NOW() | Creation timestamp      |

**Initial data**:

```sql
INSERT INTO roles (id, name, description) VALUES
  (gen_random_uuid(), 'user', 'Regular user role'),
  (gen_random_uuid(), 'admin', 'Administrator role');
```

**Indexes**:

- `idx_roles_name` on (name) - для быстрого поиска по имени

---

### Table: user_roles

**Description**: Many-to-many связь между users и roles

| Column      | Type      | Constraints                      | Description          |
| ----------- | --------- | -------------------------------- | -------------------- |
| user_id     | UUID      | FOREIGN KEY (users.id), NOT NULL | User ID              |
| role_id     | UUID      | FOREIGN KEY (roles.id), NOT NULL | Role ID              |
| assigned_at | TIMESTAMP | NOT NULL, DEFAULT NOW()          | Assignment timestamp |

**Constraints**:

- PRIMARY KEY (user_id, role_id) - composite primary key
- FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
- FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE

**Indexes**:

- `idx_user_roles_user_id` on (user_id) - для получения ролей пользователя
- `idx_user_roles_role_id` on (role_id) - для получения пользователей с ролью

---

### Table: refresh_tokens

**Description**: Хранение активных refresh tokens

| Column     | Type         | Constraints                      | Description                   |
| ---------- | ------------ | -------------------------------- | ----------------------------- |
| id         | UUID         | PRIMARY KEY                      | Token ID                      |
| user_id    | UUID         | FOREIGN KEY (users.id), NOT NULL | User ID                       |
| token_hash | VARCHAR(255) | NOT NULL                         | Token hash (для безопасности) |
| expires_at | TIMESTAMP    | NOT NULL                         | Token expiry                  |
| is_revoked | BOOLEAN      | NOT NULL, DEFAULT false          | Revocation status             |
| created_at | TIMESTAMP    | NOT NULL, DEFAULT NOW()          | Creation timestamp            |

**Constraints**:

- FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE

**Indexes**:

- `idx_refresh_tokens_user_id` on (user_id) - для получения токенов пользователя
- `idx_refresh_tokens_token_hash` on (token_hash) - для валидации токена
- `idx_refresh_tokens_expires_at` on (expires_at) - для cleanup expired tokens

**Cleanup strategy**: Периодическое удаление expired и revoked tokens (cron job или при login).

---

### Schema Diagram

```
users (1) ←→ (N) user_roles (N) ←→ (1) roles
  ↓
  (1:N)
  ↓
refresh_tokens
```

---

## Error Handling Guidelines

### Error Response Format

Все errors возвращаются в едином формате:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "details": {}
  }
}
```

### Error Codes

**Authentication errors (401)**:

- `UNAUTHORIZED` - Missing or invalid token
- `INVALID_CREDENTIALS` - Wrong email/password
- `INVALID_TOKEN` - Token expired or malformed
- `INVALID_PASSWORD` - Current password incorrect

**Authorization errors (403)**:

- `FORBIDDEN` - Insufficient permissions

**Validation errors (400)**:

- `INVALID_INPUT` - Request validation failed
- `EMAIL_ALREADY_EXISTS` - Email already registered
- `EMAIL_ALREADY_VERIFIED` - Email already verified
- `ROLE_ALREADY_ASSIGNED` - User already has this role

**Not found errors (404)**:

- `USER_NOT_FOUND` - User not found
- `ROLE_NOT_FOUND` - Role not found

**Rate limit errors (429)**:

- `RATE_LIMIT_EXCEEDED` - Too many requests

**Server errors (500)**:

- `INTERNAL_SERVER_ERROR` - Unexpected server error
- `DATABASE_ERROR` - Database operation failed

### Error Handling Strategy

1. **Validation errors**: Zod валидация на уровне controller, возврат подробных ошибок
2. **Business logic errors**: Custom error classes в service layer
3. **Database errors**: Обработка в repository layer, преобразование в понятные errors
4. **Unexpected errors**: Global error handler, логирование, возврат generic error

**Example**:

```javascript
// Custom error class
class ValidationError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.statusCode = 400;
    this.code = 'INVALID_INPUT';
    this.details = details;
  }
}

// Global error handler
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const code = err.code || 'INTERNAL_SERVER_ERROR';

  // Log error
  console.error(err);

  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message: err.message,
      ...(err.details && { details: err.details }),
    },
  });
};
```

---

## Architectural Notes

### Controller → Service → Repository Pattern

**Reasoning**: Разделение ответственности для лучшей тестируемости и поддержки.

- **Controller**: HTTP layer, валидация request/response, обработка errors
- **Service**: Business logic, orchestration
- **Repository**: Data access, SQL queries

**Trade-offs**:

- Pros: Clear separation, легко тестировать, легко менять data source
- Cons: Небольшой overhead для простых CRUD операций

**Decision**: Использовать даже для простых операций ради consistency.

### JWT vs Session-based Auth

**Decision**: JWT для stateless architecture

**Reasoning**:

- Масштабируемость: не нужно хранить sessions в памяти
- Микросервисная архитектура: можно использовать в других сервисах
- Simplicity: не нужен session store (Redis)

**Trade-offs**:

- Нельзя мгновенно инвалидировать access token
- Refresh token хранится в БД для revocation

**Mitigation**:

- Короткий TTL для access token (15 min)
- Refresh token rotation для security

### Password Storage

**Decision**: Bcrypt с 10 rounds

**Reasoning**:

- Industry standard для password hashing
- Adaptive: можно увеличить rounds в будущем
- Защита от rainbow tables и brute-force

**Alternative considered**: Argon2 (более современный, но bcrypt проверен временем)

### Database Choice

**Decision**: PostgreSQL

**Reasoning**:

- ACID guarantees для критичных auth данных
- Strong constraints (unique, foreign keys)
- JSON support для будущих расширений
- Proven reliability

---

## Non-Functional Expectations

### Security

1. **Password security**:
   - Bcrypt hashing (10 rounds)
   - Никогда не логировать пароли
   - Password strength validation

2. **Token security**:
   - JWT с HS256 algorithm
   - Secret в environment variables
   - Refresh token stored as hash в БД

3. **Input validation**:
   - Zod schemas для всех endpoints
   - SQL injection protection (parameterized queries)
   - XSS protection (helmet middleware)

4. **Rate limiting**:
   - Защита от brute-force
   - Per-IP и per-user limits

5. **CORS**:
   - Конфигурация allowed origins
   - Credentials support

### Performance

1. **Database**:
   - Indexes на frequently queried fields
   - Connection pooling (pg pool)

2. **Caching** (после MVP):
   - Redis для rate limiting
   - Cache user roles

### Reliability

1. **Error handling**:
   - Все errors обрабатываются gracefully
   - Логирование errors для debugging

2. **Data integrity**:
   - Database constraints
   - Transactions для multi-step operations

3. **Validation**:
   - Input validation на всех endpoints
   - Type safety с TypeScript

### Scalability

1. **Stateless architecture**:
   - JWT позволяет horizontal scaling
   - Нет session storage dependency

2. **Database**:
   - Prepared для read replicas
   - Indexes для performance

---

## Advices & Optimization

### Security Improvements

1. **Token blacklisting**:
   - Хранить revoked access tokens в Redis с TTL
   - Проверять при каждом запросе
   - Позволяет мгновенно инвалидировать токены

2. **Refresh token rotation**:
   - При каждом refresh генерировать новый refresh token
   - Инвалидировать старый
   - Защита от token theft

3. **Device tracking**:
   - Хранить информацию об устройствах (User-Agent, IP)
   - Показывать пользователю активные sessions
   - Возможность logout с конкретного устройства

4. **2FA/MFA**:
   - TOTP-based (Google Authenticator)
   - SMS-based (опционально)
   - Backup codes

5. **OAuth integration**:
   - Google OAuth
   - GitHub OAuth
   - Facebook/Apple OAuth

6. **Security headers**:
   - CSP (Content Security Policy)
   - HSTS (HTTP Strict Transport Security)
   - X-Frame-Options

7. **Audit logging**:
   - Логирование всех auth events (login, logout, password change)
   - IP addresses, timestamps
   - Failed login attempts

### Performance Optimizations

1. **Caching**:
   - Redis для user roles (TTL 5-15 min)
   - Cache frequently accessed user data
   - Invalidate on update

2. **Database optimizations**:
   - Read replicas для GET endpoints
   - Index optimization на основе query patterns
   - Partial indexes для frequently filtered data

3. **Rate limiting с Redis**:
   - Более эффективно чем in-memory
   - Работает при horizontal scaling

4. **Response compression**:
   - Gzip compression для API responses

### Scalability Considerations

1. **Microservices architecture**:
   - Выделить auth service отдельно
   - Использовать как SSO для других сервисов
   - API Gateway для routing

2. **Database sharding**:
   - По user_id для horizontal scaling
   - Требуется при миллионах users

3. **CDN для static content**:
   - Если будет frontend для auth pages

### Features Planned for Future

1. **Permission-based access**:
   - Таблица `permissions`
   - Связь `role_permissions`
   - Granular access control

2. **Organization/Workspace support**:
   - Multi-tenant architecture
   - User может быть в нескольких organizations
   - Разные роли в разных organizations

3. **Email change flow**:
   - Верификация нового email
   - Откат если не подтвержден в течение N дней

4. **Account deletion**:
   - Soft delete vs hard delete
   - Grace period для восстановления

5. **User activity tracking**:
   - Last login
   - Login history
   - IP addresses

6. **Advanced password policies**:
   - Password history (не использовать последние N паролей)
   - Password expiry (forced change every N days)
   - Custom password rules per organization

7. **Magic link authentication**:
   - Passwordless login via email
   - Alternative to password

8. **API keys для programmatic access**:
   - Генерация API keys
   - Scope-based permissions
   - Revocation

### Monitoring & Observability

1. **Metrics**:
   - Login success/failure rates
   - Token generation/validation latency
   - Active users count
   - API endpoint response times

2. **Logging**:
   - Structured logging (JSON format)
   - Log levels (debug, info, warn, error)
   - Correlation IDs для tracing

3. **Health checks**:
   - `/health` endpoint
   - Database connectivity check
   - Redis connectivity check (если используется)

4. **Alerting**:
   - High error rates
   - Database connection issues
   - Unusual login patterns

### Development Workflow

1. **Testing**:
   - Unit tests (Jest)
   - Integration tests для API endpoints
   - Test database setup
   - Mock external services (email)

2. **CI/CD**:
   - Automated tests на каждый commit
   - Linting и formatting checks
   - Automated migrations на deploy

3. **Documentation**:
   - API documentation (Swagger/OpenAPI)
   - Code documentation (JSDoc)
   - Setup instructions в README

4. **Environment management**:
   - `.env.example` template
   - Separate configs для dev/staging/prod
   - Secrets management (not in git)

---

**END OF DOCUMENTATION**
