import schemes from '@generated/json-schema/json-schema.json';
import responseWrapper from '@middlewares/response';
import { router as authRoute } from '@modules/auth/auth.routes';
import oauthRoutes from '@modules/oauth/oauth.routes';
import { router as rolesRoute } from '@modules/roles/roles.routes';
import { router as userRolesRoute } from '@modules/user-roles/user-roles.routes';
import { router as usersRoute } from '@modules/users/users.routes';
import express from 'express';
import { errorHandler, notFoundHandler } from 'shared/errors/error-handlers';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUI from 'swagger-ui-express';

const swaggerSpec = swaggerJSDoc({
  swaggerDefinition: {
    openapi: '3.0.0',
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

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(responseWrapper);

  app.use('/api/docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec));

  app.use('/api/v1', authRoute);
  app.use('/api/v1', rolesRoute);
  app.use('/api/v1', userRolesRoute);
  app.use('/api/v1', usersRoute);
  app.use(oauthRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
