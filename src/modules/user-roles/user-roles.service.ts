import { NotFoundError } from '@errors/error-types';
import * as roleRepo from '@modules/roles/roles.repository';
import * as userRoleRepo from '@modules/user-roles/user-roles.repository';
import * as userRepo from '@modules/users/users.repository';

export async function assignRoleToUser(user_id: string, role_id: number) {
  const role = await roleRepo.findById(role_id);
  if (role === null) {
    throw new NotFoundError('Role not found');
  }
  const user = await userRepo.findById(user_id);
  if (user === null) {
    throw new NotFoundError('User not found');
  }
  return await userRoleRepo.assignRole(user_id, role_id);
}

export async function removeRoleFromUser(user_id: string, role_id: number) {
  const role = await roleRepo.findById(role_id);
  if (role === null) {
    throw new NotFoundError('Role not found');
  }
  const user = await userRepo.findById(user_id);
  if (user === null) {
    throw new NotFoundError('User not found');
  }
  return await userRoleRepo.removeRole(user_id, role_id);
}

export async function removeAllRolesFromUser(user_id: string) {
  const user = await userRepo.findById(user_id);
  if (user === null) {
    throw new NotFoundError('User not found');
  }
  return await userRoleRepo.removeAllRoles(user_id);
}

export async function getRolesOfUser(user_id: string) {
  const user = await userRepo.findById(user_id);
  if (user === null) {
    throw new NotFoundError('User not found');
  }
  return await userRoleRepo.getUserRoles(user_id);
}

export async function getUsersOfRole(role_id: number) {
  const role = await roleRepo.findById(role_id);
  if (!role) {
    throw new NotFoundError('Role not found');
  }
  return await userRoleRepo.getRoleUsers(role_id);
}

export async function checkUserRole(user_id: string, role_id: number) {
  const role = await roleRepo.findById(role_id);
  if (role === null) {
    throw new NotFoundError('Role not found');
  }
  const user = await userRepo.findById(user_id);
  if (user === null) {
    throw new NotFoundError('User not found');
  }
  return await userRoleRepo.hasRole(user_id, role_id);
}
