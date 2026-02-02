import { ConflictError, ForbiddenError } from '@errors/error-types';
import {
  approveAuthorization,
  authorizeRequest,
  exchangeAuthCode,
} from '@modules/auth-codes/auth-codes.service';
import * as emailVerRepo from '@modules/email-verification/email-verification.service';
import * as refreshRepo from '@modules/refresh-tokens/refresh-tokens.repository';
import * as refreshService from '@modules/refresh-tokens/refresh-tokens.service';
import { refresh as refreshAccessToken } from '@modules/refresh-tokens/refresh-tokens.service';
import { getRolesOfUser } from '@modules/user-roles/user-roles.service';
import * as userRepo from '@modules/users/users.repository';
import * as userService from '@modules/users/users.service';
import { promisifiedCatcher } from '@utils/catcher';
import { verifyPassword } from '@utils/password';
import { generateAccessToken, verifyRefreshToken } from '@utils/token';
import { NextFunction, Request, Response } from 'express';

export const register = promisifiedCatcher(
  async (
    req: Request<{}, {}, { email: string; password: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const { email, password } = req.body;

    // TODO: Password check

    const user = await userRepo.findByEmail(email);
    if (user !== null) {
      throw new ConflictError('Email already exist');
    }

    const newUser = await userService.createUser({ email, password });
    const emailVerToken = await emailVerRepo.create(newUser.id);

    // TODO: Send email verification mail

    return res.status(201).json(newUser);
  },
);

export const login = promisifiedCatcher(
  async (
    req: Request<{}, {}, { email: string; password: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const { email, password } = req.body;

    const user = await userRepo.findByEmail(email);
    if (user === null) {
      throw new ConflictError('user does not exist');
    }
    const isPassValid = await verifyPassword(password, user.password);

    if (!isPassValid) {
      throw new ConflictError('Incorrect password');
    }
    const userRoles = await getRolesOfUser(user.id);
    const accessToken = generateAccessToken(
      user.id,
      email,
      userRoles.map((role) => role.role.name),
    );
    const refreshToken = await refreshService.generate(user.id, email);

    return res.success(
      { user, refresh_token: refreshToken, access_token: accessToken },
      201,
    );
  },
);

export const refresh = promisifiedCatcher(
  async (
    req: Request<{}, {}, { refresh_token: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const { refresh_token } = req.body;

    const isValidToken = verifyRefreshToken(refresh_token);
    if (!isValidToken) {
      throw new ForbiddenError('Refresh token invalid');
    }

    const tokenRecord =
      await refreshRepo.findActualRefreshTokens(refresh_token);
    if (!tokenRecord) {
      throw new ForbiddenError('Refresh token invalid');
    }

    const user = await userRepo.findById(tokenRecord.user_id);
    if (user === null) {
      throw new ConflictError('user does not exist');
    }

    const userRoles = await getRolesOfUser(user.id);
    // TODO: get email from token
    const accessToken = generateAccessToken(
      tokenRecord.user_id,
      user.email,
      userRoles.map((role) => role.role.name),
    );

    return res.success({ user, access_token: accessToken }, 201);
  },
);

export const logout = promisifiedCatcher(
  async (
    req: Request<{}, {}, { refresh_token: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const { refresh_token } = req.body;

    await refreshService.revoke(refresh_token);

    return res.status(201);
  },
);

// TODO: Split next requests to service and controller

export const authorizeClient = promisifiedCatcher(
  async (
    req: Request<
      {
        client_id: string;
        redirect_uri: string;
        response_type: string;
        state?: any;
      },
      {},
      {}
    >,
    res: Response,
    next: NextFunction,
  ) => {
    const { client_id, redirect_uri, response_type, state } = req.params;
    const authReq = await authorizeRequest({
      client_id,
      redirect_uri,
      response_type,
      state,
    });

    // Тут должна быть форма логина
    // Для примера редиректим на login page с параметрами
    const loginUrl = new URL(
      '/login-page',
      req.protocol + '://' + req.get('host'),
    );
    loginUrl.searchParams.set('client_id', authReq.clientId);
    loginUrl.searchParams.set('redirect_uri', authReq.redirectUri);
    if (authReq.state) loginUrl.searchParams.set('state', authReq.state);

    res.redirect(loginUrl.toString());
  },
);

export const authorizeApprove = promisifiedCatcher(
  async (
    req: Request<
      {},
      {},
      {
        email: string;
        password: string;
        redirect_uri: string;
        client_id: string;
        state?: any;
      }
    >,
    res: Response,
    next: NextFunction,
  ) => {
    const { email, password, redirect_uri, client_id, state } = req.body;

    // TODO: make stronger validation (use zod)
    if (
      email.trim().match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/) ===
        null &&
      password.trim().length > 8
    ) {
      throw new ForbiddenError();
    }

    const user = await userService.getUserByEmail(email);

    const passwordIsCorrect = await verifyPassword(password, user.password);

    if (!passwordIsCorrect) {
      throw new ConflictError('Invalid credentials');
    }

    const redirectUrl = await approveAuthorization(
      user.id,
      client_id,
      redirect_uri,
      state,
    );
    res.success({ redirect: redirectUrl });
  },
);

export const exchangeCodeToToken = promisifiedCatcher(
  async (
    req: Request<
      {},
      {},
      {
        grant_type: 'authorization_code' | 'refresh_token';
        code: string;
        client_secret: string;
        client_id: string;
        refresh_token: string;
      }
    >,
    res: Response,
    next: NextFunction,
  ) => {
    const { grant_type, code, client_secret, client_id, refresh_token } =
      req.body;

    if (grant_type === 'authorization_code') {
      if (!code || !client_id || !client_secret) {
        throw new ForbiddenError('Missing required parameters');
      }

      const { access_token, refresh_token } = await exchangeAuthCode(
        code,
        client_id,
        client_secret,
      );

      res.success({ access_token, refresh_token });
    } else if (grant_type === 'refresh_token') {
      if (!refresh_token) {
        throw new ForbiddenError('Refresh token required');
      }
      verifyRefreshToken(refresh_token);

      const tokens = await refreshAccessToken(refresh_token);

      res.success({
        access_token: tokens.accessToken,
        refresh_token: tokens.refreshToken,
      });
    }
  },
);
