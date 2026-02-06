import { ConflictError, ForbiddenError } from '@errors/error-types';
import * as emailVerRepo from '@modules/email-verification/email-verification.service';
import * as refreshRepo from '@modules/refresh-tokens/refresh-tokens.repository';
import * as refreshService from '@modules/refresh-tokens/refresh-tokens.service';
import { getRolesOfUser } from '@modules/user-roles/user-roles.service';
import * as userRepo from '@modules/users/users.repository';
import * as userService from '@modules/users/users.service';
import { CreateUserInput } from '@modules/users/users.types';
import { promisifiedCatcher } from '@utils/catcher';
import { verifyPassword } from '@utils/password';
import { generateAccessToken, verifyRefreshToken } from '@utils/token';
import { NextFunction, Request, Response } from 'express';

export const register = promisifiedCatcher(
  async (
    req: Request<unknown, unknown, CreateUserInput>,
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

    return res.success(newUser);
  },
);

export const login = promisifiedCatcher(
  async (
    req: Request<unknown, unknown, CreateUserInput>,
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
    req: Request<unknown, unknown, { refresh_token: string }>,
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

    const user = await userRepo.findById(tokenRecord.userId);
    if (user === null) {
      throw new ConflictError('user does not exist');
    }

    const userRoles = await getRolesOfUser(user.id);
    // TODO: get email from token
    const accessToken = generateAccessToken(
      tokenRecord.userId,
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

    return res.success({});
  },
);
