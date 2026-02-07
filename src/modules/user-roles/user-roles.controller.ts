import { UserRoleInputSchema } from '@generated/validator/schemas';
import * as userRoleService from '@modules/user-roles/user-roles.service';
import { catcher } from '@utils/catcher';
import { NextFunction, Request, Response } from 'express';

// TODO: Update res default return to res.success

const assignRoleToUser = catcher(
  async (
    req: Request<unknown, unknown, { user_id: string; role_id: number }>,
    res: Response,
    next: NextFunction,
  ) => {
    // TODO: Move to middleware validation
    const parsed = UserRoleInputSchema.safeParse(req.body);

    const assigned = await userRoleService.assignRoleToUser(
      req.body.user_id,
      req.body.role_id,
    );
    res.status(201).json(assigned);
  },
);

const deleteRoleFromUser = catcher(
  async (
    req: Request<unknown, unknown, { user_id: string; role_id: number }>,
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

const deleteAllRoleFromUser = catcher(
  async (
    req: Request<unknown, unknown, { user_id: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const assigned = await userRoleService.removeAllRolesFromUser(
      req.body.user_id,
    );
    res.status(201).json(assigned);
  },
);

const getAllRolesOfUser = catcher(
  async (
    req: Request<{ user_id: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const assigned = await userRoleService.getRolesOfUser(req.params.user_id);
    res.status(201).json(assigned);
  },
);

const getAllUsersOfRole = catcher(
  async (
    req: Request<{ role_id: number }>,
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

