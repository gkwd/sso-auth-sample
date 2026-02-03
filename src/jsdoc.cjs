const schemes = require('./generated/json-schema/json-schema.json');
const swaggerJSDoc = require('swagger-jsdoc');

const swaggerSpec = swaggerJSDoc({
  swaggerDefinition: {
    openapi: '3.0.0',
    host: 'http://localhost:3000/', // Host (optional)
    basePath: '/api/v1',
    info: {
      title: 'Localhost Auth',
      description: `
          Сервис авторизации и аутентификации с SSO сервисом.
        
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
          `,
      version: '0.1.0',
      contact: {
        name: 'Ulugbek Ibragimov',
        email: 'iulugbek21@gmail.com',
      },
    },
    security: {
      BearerAuthHeader: [],
    },
    components: {
      schemas: schemes.definitions,
      securitySchemes: {
        BearerAuthHeader: {
          in: 'header',
          type: 'http',
          name: 'Authorization',
          example: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
          bearerFormat: 'JWT',
          description:
            'Аутентификация через JWT Bearer токен. Заголовок: Authorization: Bearer <access_token>',
          scheme: 'bearer',
        },
      },
      parameters: {
        'path-id-number': {
          name: 'path-id-number',
          in: 'path',
          required: true,
          schema: {
            type: 'number',
          },
        },
        'path-id-string': {
          name: 'path-id-string',
          in: 'path',
          required: true,
          schema: {
            type: 'string',
          },
        },
      },
    },
    servers: [
      {
        url: 'http://localhost:3000/api/v1/',
      },
    ],
  },
  apis: [
    'app.ts',
    './**/*.routes.ts',
    './src/shared/errors/error-types.ts',
    './src/middlewares/response.ts',
  ],
});

module.exports = swaggerSpec;
