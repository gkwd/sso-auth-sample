// // Новые для SSO
// GET  /oauth/authorize           // Показать форму разрешения
// POST /oauth/authorize           // Подтвердить разрешение
// POST /oauth/token               // Обменять code на токены
// POST /oauth/introspect          // Проверить валидность токена
// GET  /oauth/.well-known/jwks.json // Публичные ключи для JWT
// POST /oauth/revoke              // Отозвать токен

import * as clientService from '@modules/clients/clients.service';
import { promisifiedCatcher } from '@utils/catcher';
import type { NextFunction, Request, Response } from 'express';

// // Управление клиентами (для второго сервиса)
// POST   /oauth/clients           // Зарегистрировать клиента
// GET    /oauth/clients/:id       // Получить инфо о клиенте
// PATCH  /oauth/clients/:id       // Обновить клиента
// DELETE /oauth/clients/:id

const authorizeSsoClient = promisifiedCatcher(
  async (
    req: Request<{ client_id: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const client = await clientService.getClientById(req.params.client_id);
    // Проверить client_id существует ли в БД
    // Проверить redirect_uri совпадает с зарегистрированным
    // Валидировать response_type (должен быть 'code')
    // Валидировать scope (разрешенные скоупы для клиента)
    // Если GET - показать форму "Разрешить доступ приложению X?"
    // Если POST - пользователь подтвердил:
    // Создать authorization code (случайная строка, живет 10 мин)
    // Сохранить связь: code → user_id, client_id, scope, redirect_uri
    // Редирект на redirect_uri?code=XXX&state=YYY
  },
);
