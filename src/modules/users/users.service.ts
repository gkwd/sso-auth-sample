import { ConflictError, NotFoundError } from '@errors/error-types';
import * as userRepo from '@modules/users/users.repository';
import { hashPassword } from '@utils/password';

export async function createUser(data: { email: string; password: string }) {
  const emailExists = await userRepo.findByEmail(data.email);
  if (emailExists) {
    throw new ConflictError('Email already in use');
  }
  const hashedPass = await hashPassword(data.password);

  const user = await userRepo.create({
    email: data.email,
    password: hashedPass,
  });

  return user;
}

export async function getUserById(id: string) {
  const user = await userRepo.findById(id);
  if (user === null) {
    throw new NotFoundError('User not found');
  }
  return user;
}

export async function getUserByEmail(email: string) {
  const user = await userRepo.findByEmail(email);
  if (user === null) {
    throw new NotFoundError('User not found');
  }
  return user;
}

export async function getAllUsers() {
  return await userRepo.getAll();
}

export async function updateUser(
  id: string,
  data: { email?: string; isEmailVerified?: boolean; passwordHash?: string },
) {
  const user = await userRepo.findById(id);

  if (!user) {
    throw new NotFoundError('User not found');
  }

  if (data.email) {
    const existingUser = await userRepo.findByEmail(data.email);
    if (existingUser && existingUser.id !== id) {
      throw new ConflictError('Email already in use');
    }
  }

  return await userRepo.update(id, data);
}

export async function deleteUserById(id: string) {
  const user = await userRepo.findById(id);
  if (!user) {
    throw new NotFoundError('User not found');
  }
  return await userRepo.deleteById(id);
}

export async function updatePassword(userId: string, password: string) {
  const user = await userRepo.findById(userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  // TODO: add password strength verification
  return await userRepo.updatePassword(userId, password);
}
