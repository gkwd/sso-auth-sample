import {
  updateUserSchema,
  userIdParamSchema,
} from '@modules/users/users.schema';
import * as userService from '@modules/users/users.service';
import { UpdateUserInput, UserIdParam } from '@modules/users/users.types';
import { promisifiedCatcher } from '@utils/catcher';
import { NextFunction, Request, Response } from 'express';

const getAllUsers = promisifiedCatcher(
  async (req: Request, res: Response, next: NextFunction) => {
    const users = await userService.getAllUsers();
    res.status(201).json(users);
  },
);

const getUserById = promisifiedCatcher(
  async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    const user = await userService.getUserById(req.params.id);
    res.status(201).json(user);
  },
);

const deleteUserById = promisifiedCatcher(async (req: Request<UserIdParam>) => {
  userIdParamSchema.parse(req.params);
  const user = userService.deleteUserById(req.params.id);
  return user;
});

const updateUser = promisifiedCatcher(
  async (
    req: Request<UserIdParam, unknown, UpdateUserInput>,
    res: Response,
    next: NextFunction,
  ) => {
    userIdParamSchema.parse(req.params);
    updateUserSchema.parse(req.body);
    const user = await userService.updateUser(req.params.id, {
      email: req.body.email,
      isVerified: req.body.isVerified,
    });
    res.status(201).json(user);
  },
);

export { deleteUserById, getAllUsers, getUserById, updateUser };
