import { GRANT_TYPE } from '@config/grants';
import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from '@errors/error-types';
import { validateAuthCode } from '@modules/auth-codes/auth-codes.service';
import * as clientsService from '@modules/clients/clients.service';
import * as oauthService from '@modules/oauth/oauth.service';
import * as userService from '@modules/users/users.service';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
} from '@utils/token'; // твоя функция генерации JWT
import type { NextFunction, Request, Response } from 'express';

// TODO: Use catcher func
// GET /oauth/authorize
export async function authorize(
  req: Request<
    unknown,
    unknown,
    unknown,
    {
      client_id: string;
      redirect_uri: string;
      state: string;
      response_type: string;
    }
  >,
  res: Response,
  next: NextFunction,
) {
  const { client_id, redirect_uri, state, response_type } = req.query;

  // Валидация параметров
  if (!client_id || !redirect_uri || response_type !== 'code') {
    throw new ConflictError('Missing or invalid parameters');
  }

  const client = await clientsService.validateUri(client_id, redirect_uri);

  res.status(200).send(`
    <!DOCTYPE html>
    <html>
    <head><title>Login - ${client.name}</title></head>
    <body>
      <h2>Login to ${client.name}</h2>
      <form method="POST" action="/oauth/authenticate">
        <input type="hidden" name="client_id" value="${client_id}" />
        <input type="hidden" name="redirect_uri" value="${redirect_uri}" />
        <input type="hidden" name="state" value="${state || ''}" />
        
        <label>Email:</label>
        <input type="email" name="email" required /><br/>
        
        <label>Password:</label>
        <input type="password" name="password" required /><br/>
        
        <button type="submit">Login</button>
      </form>
    </body>
    </html>
  `);
}

export async function authenticate(
  req: Request<
    unknown,
    unknown,
    {
      email: string;
      password: string;
      client_id: string;
      redirect_uri: string;
      state: string;
    }
  >,
  res: Response,
) {
  const authCode = await oauthService.generateOauth(req.body);
  const url = await oauthService.createRedirectUrl(
    req.body.redirect_uri,
    authCode.code,
    req.body.state,
  );

  res.redirect(url.toString());
}

export async function token(
  req: Request<
    unknown,
    unknown,
    {
      grant_type: GRANT_TYPE;
      code: string;
      client_id: string;
      client_secret: string;
      redirect_uri: string;
    }
  >,
  res: Response,
) {
  const { grant_type, code, client_id, client_secret, redirect_uri } = req.body;

  if (grant_type !== GRANT_TYPE.AUTH_CODE)
    throw new ForbiddenError('Unsopported grant type');
  // return res.status(400).json({
  //     error: 'unsupported_grant_type',
  // });

  // Проверяем client credentials
  const client = await clientsService.getClientById(client_id);
  if (client.secret !== client_secret)
    return new ForbiddenError('Invalid credential');

  // Валидируем authorization code
  const user = await validateAuthCode(code, client_id, redirect_uri);
  if (!user) throw new NotFoundError('User not found');

  // Генерируем токены

  const access_token = generateAccessToken(
    user.id,
    user.email,
    user.userRole.map((ur) => ur.role.name),
  );
  const refresh_token = generateRefreshToken(
    user.id,
    user.email,
    user.userRole.map((ur) => ur.role.name),
  );

  res.success({
    access_token,
    refresh_token,
    token_type: 'Bearer',
    expires_in: 3600,
  });
}

// POST /oauth/validate - для Сервиса B
export async function validate(req: Request, res: Response) {
  const { token } = req.body;

  if (!token) throw new ConflictError('Token not provided');

  const decoded = verifyAccessToken(token);
  const { name, email, id, isVerified } = await userService.getUserById(
    decoded.user_id,
  );

  res.success({ name, email, id, isVerified });
}
