import {
  UpdateUserSchema,
  UserIdParamSchema,
} from '@modules/users/users.schema';
import * as userService from '@modules/users/users.service';
import { UpdateUserType, UserIdParamType } from '@modules/users/users.types';
import { catcher } from '@utils/catcher';
import { NextFunction, Request, Response } from 'express';

const getAllUsers = catcher(
  async (req: Request, res: Response, next: NextFunction) => {
    const users = await userService.getAllUsers();
    res.status(201).json(users);
  },
);

const getUserById = catcher(
  async (req: Request<UserIdParamType>, res: Response, next: NextFunction) => {
    const user = await userService.getUserById(req.params.id);
    res.status(201).json(user);
  },
);

const deleteUserById = catcher(async (req: Request<UserIdParamType>) => {
  UserIdParamSchema.parse(req.params);
  const user = userService.deleteUserById(req.params.id);
  return user;
});

const updateUser = catcher(
  async (
    req: Request<UserIdParamType, unknown, UpdateUserType>,
    res: Response,
    next: NextFunction,
  ) => {
    UserIdParamSchema.parse(req.params);
    UpdateUserSchema.parse(req.body);
    const user = await userService.updateUser(req.params.id, {
      email: req.body.email,
      isVerified: req.body.isVerified,
    });
    res.status(201).json(user);
  },
);

export { deleteUserById, getAllUsers, getUserById, updateUser };
