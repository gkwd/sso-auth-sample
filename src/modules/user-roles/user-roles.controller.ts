import { UserRolesInputSchema } from '@generated/validator/schemas';
import * as userRoleService from '@modules/user-roles/user-roles.service';
import { promisifiedCatcher } from '@utils/catcher';
import { NextFunction, Request, Response } from 'express';

const assignRoleToUser = promisifiedCatcher(
  async (
    req: Request<{}, {}, { user_id: string; role_id: number }, {}>,
    res: Response,
    next: NextFunction,
  ) => {
    const parsed = UserRolesInputSchema.safeParse(req.body);
    console.log(parsed);

    const assigned = await userRoleService.assignRoleToUser(
      req.body.user_id,
      req.body.role_id,
    );
    res.status(201).json(assigned);
  },
);

const deleteRoleFromUser = promisifiedCatcher(
  async (
    req: Request<{}, {}, { user_id: string; role_id: number }, {}>,
    res: Response,
    next: NextFunction,
  ) => {
    const assigned = await userRoleService.removeRoleFromUser(
      req.body.user_id,
      req.body.role_id,
    );
    res.status(201).json(assigned);
  },
);

const deleteAllRoleFromUser = promisifiedCatcher(
  async (
    req: Request<{}, {}, { user_id: string }, {}>,
    res: Response,
    next: NextFunction,
  ) => {
    const assigned = await userRoleService.removeAllRolesFromUser(
      req.body.user_id,
    );
    res.status(201).json(assigned);
  },
);

const getAllRolesOfUser = promisifiedCatcher(
  async (
    req: Request<{ user_id: string }, {}, {}, {}>,
    res: Response,
    next: NextFunction,
  ) => {
    const assigned = await userRoleService.getRolesOfUser(req.params.user_id);
    res.status(201).json(assigned);
  },
);

const getAllUsersOfRole = promisifiedCatcher(
  async (
    req: Request<{ role_id: number }, {}, {}, {}>,
    res: Response,
    next: NextFunction,
  ) => {
    const assigned = await userRoleService.getUsersOfRole(req.params.role_id);
    res.status(201).json(assigned);
  },
);

export {
  assignRoleToUser,
  deleteAllRoleFromUser,
  deleteRoleFromUser,
  getAllRolesOfUser,
  getAllUsersOfRole
};

