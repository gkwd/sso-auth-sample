import { ConflictError, NotFoundError } from '@errors/error-types';
import * as role from '@modules/roles/roles.repository';
import * as userRoles from '@modules/user-roles/user-roles.repository';

export async function createRole(name: string, description?: string) {
  if (!name || name.trim().length === 0) {
    throw new ConflictError('Имя роли не может быть пустым');
  }

  const existing = await role.findByName(name);
  if (existing) {
    throw new ConflictError('Роль с таким именем уже существует');
  }

  return await role.create({ name, description });
}

export async function deleteRole(id: number) {
  const roleById = await role.findById(id);
  if (!roleById) {
    throw new NotFoundError('Роль не найдена');
  }

  const usersWithRole = await userRoles.countByrole_id(id);
  if (usersWithRole > 0) {
    throw new ConflictError(
      'Невозможно удалить роль, назначенную пользователям',
    );
  }

  return await role.deleteById(id);
}

export async function updateRole(
  id: number,
  data: { name?: string; description?: string },
) {
  const roleById = await role.findById(id);
  if (!roleById) {
    throw new NotFoundError('Роль не найдена');
  }

  if (data.name) {
    const existing = await role.findByName(data.name);
    if (existing && existing.id !== id) {
      throw new ConflictError('Роль с таким именем уже существует');
    }
  }

  return await role.update(id, data);
}

export async function getAllRoles() {
  return await role.findAll();
}

export async function getRoleById(id: number) {
  const roleById = await role.findById(id);
  if (!roleById) {
    throw new NotFoundError('Роль не найдена');
  }
  return roleById;
}

export async function getRoleByName(name: string) {
  const roleByName = await role.findByName(name);
  if (!roleByName) {
    throw new NotFoundError('Роль не найдена');
  }
  return roleByName;
}
