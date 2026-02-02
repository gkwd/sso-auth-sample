import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from '@errors/error-types';
import * as clientRepo from '@modules/clients/clients.repository';
import { generateToken, hashToken, verifyToken } from '@utils/token';

// export async function getClientById(id: string) {
//   const client = await clientsRepo.findById(id);
//   if (client === null) {
//     throw new NotFoundError('Client not found');
//   }
//   return client;
// }

// export async function validateClient(clientId: string, clientSecret: string) {
//   const client = await getClientById(clientId);
//   if (!client.enabled) {
//     throw new ConflictError('Client disabled');
//   }
//   if (client.secret !== clientSecret) {
//     throw new ConflictError('Invalid client credentials');
//   }
//   return client;
// }

// const validateClient = (clientId, clientSecret) => {
//     const client = clients.get(clientId);
//     if (!client) return null;
//     if (client.secret !== clientSecret) return null;
//     return client;
//   }

export async function createClient(name: string, redirectUris: string[]) {
  if (
    redirectUris.some(
      (uri) => uri.includes('http://') && !uri.includes('localhost'),
    )
  ) {
    throw new ConflictError('Every URI must be protected');
  }
  const clientSecret = generateToken();
  const client = await clientRepo.create(
    await hashToken(clientSecret),
    name,
    redirectUris,
  );

  return client;
}

export async function validateClient(clientId: string, secret: string) {
  const client = await clientRepo.findById(clientId);
  if (!client) {
    throw new NotFoundError('Client not found');
  }

  if (!(await verifyToken(secret, client.secret))) {
    throw new ForbiddenError('Client not verified');
  }

  return client;
}

export async function validateUri(clientId: string, redirectUri: string) {
  const client = await clientRepo.findById(clientId);
  if (!client) {
    throw new NotFoundError('Client not found');
  }
  if (!client.redirectUris.includes(redirectUri)) {
    throw new ConflictError('Redirect URI not allowed');
  }

  return client;
}

export async function getClientById(clientId: string) {
  const client = await clientRepo.findById(clientId);
  if (!client) {
    throw new NotFoundError('Client not found');
  }

  return client;
}
