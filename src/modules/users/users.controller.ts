import * as userService from '@modules/users/users.service';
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

const deleteUserById = promisifiedCatcher(
  async (req: Request<{ id: string }>) => {
    const user = userService.deleteUserById(req.params.id);
    return user;
  },
);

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

export { deleteUserById, getAllUsers, getUserById, updateUser };
