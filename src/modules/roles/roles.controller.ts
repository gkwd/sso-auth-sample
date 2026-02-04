import { RoleCreateInputObjectZodSchema } from '@generated/validator/schemas';
import * as roleService from '@modules/roles/roles.service';
import { promisifiedCatcher } from '@utils/catcher';
import { NextFunction, Request, Response } from 'express';

const createRole = promisifiedCatcher(
  async (
    req: Request<{}, {}, { name: string; description?: string }, {}>,
    res: Response,
    next: NextFunction,
  ) => {
    RoleCreateInputObjectZodSchema.parse(req.body);
    const role = await roleService.createRole(
      req.body.name,
      req.body.description,
    );
    res.status(201).json(role);
  },
);

const getAllRoles = promisifiedCatcher(
  async (_: Request, res: Response, next: NextFunction) => {
    const roles = await roleService.getAllRoles();
    res.status(201).json(roles);
  },
);

const getRoleById = promisifiedCatcher(
  async (req: Request<{ id: number }>, res: Response, next: NextFunction) => {
    const role = await roleService.getRoleById(req.params.id);
    res.status(201).json(role);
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
    req: Request<
      { id: number },
      {},
      { name?: string; description?: string },
      {}
    >,
    res: Response,
    next: NextFunction,
  ) => {
    const role = await roleService.updateRole(req.params.id, {
      name: req.body.name,
      description: req.body.description,
    });
    res.status(201).json(role);
  },
);

const deleteRole = promisifiedCatcher(
  async (req: Request<{ id: number }>, res: Response, next: NextFunction) => {
    const role = await roleService.deleteRole(req.params.id);
    return res.status(204).json(role);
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

