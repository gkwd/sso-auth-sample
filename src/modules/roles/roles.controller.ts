import * as roleService from '@modules/roles/roles.service';
import {
  CreateRoleInput,
  RoleIdParam,
  UpdateRoleInput,
} from '@modules/roles/roles.types';
import { promisifiedCatcher } from '@utils/catcher';
import type { NextFunction, Request, Response } from 'express';

const createRole = promisifiedCatcher(
  async (
    req: Request<unknown, unknown, CreateRoleInput>,
    res: Response,
    next: NextFunction,
  ) => {
    const role = await roleService.createRole(
      req.body.name,
      req.body.description,
    );
    res.success(role, 200);
  },
);

const getAllRoles = promisifiedCatcher(
  async (_: Request, res: Response, next: NextFunction) => {
    const roles = await roleService.getAllRoles();
    res.success(roles);
  },
);

const getRoleById = promisifiedCatcher(
  async (req: Request<RoleIdParam>, res: Response, next: NextFunction) => {
    const role = await roleService.getRoleById(req.params.id);
    res.success(role);
  },
);

const getRoleByName = promisifiedCatcher(
  async (req: Request<{ name: string }>, res: Response, next: NextFunction) => {
    const role = await roleService.getRoleByName(req.params.name);
    res.status(201).json(role);
  },
);

const updateRole = promisifiedCatcher(
  async (
    req: Request<RoleIdParam, unknown, UpdateRoleInput>,
    res: Response,
    next: NextFunction,
  ) => {
    const role = await roleService.updateRole(req.params.id, {
      name: req.body.name,
      description: req.body.description,
    });
    res.success(role);
  },
);

const deleteRole = promisifiedCatcher(
  async (req: Request<RoleIdParam>, res: Response, next: NextFunction) => {
    const role = await roleService.deleteRole(req.params.id);
    return res.success(role);
  },
);

export {
  createRole,
  deleteRole,
  getAllRoles,
  getRoleById,
  getRoleByName,
  updateRole
};

