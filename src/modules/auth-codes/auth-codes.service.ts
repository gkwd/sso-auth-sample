import { ConflictError, UnauthorizedError } from '@errors/error-types';
import * as authCodeRepo from '@modules/auth-codes/auth-codes.repository';
import {
    getClientById,
    validateClient,
} from '@modules/clients/clients.service';
import {
    generateAccessToken,
    generateRefreshToken,
    generateToken,
} from '@utils/token';

export async function generateAuthCode(userId: string, clientId: string) {
  const code = generateToken();
  const codeRecord = await authCodeRepo.createAuthCode(code, userId, clientId);

  return codeRecord;
}

export async function exchangeAuthCode(
  code: string,
  clientId: string,
  clientSecret: string,
) {
  const authCode = await authCodeRepo.getAuthCodeByCode(code);
  if (!authCode) {
    throw new ConflictError('Invalid or expired authorization code');
  }
  if (authCode.client_id !== clientId) {
    throw new ConflictError('Client mismatch');
  }

  const userRoles = authCode.user.userRoles.map((role) => role.role.name);

  await validateClient(clientId, clientSecret);

  await authCodeRepo.removeAuthCode(code);

  const refreshToken = generateRefreshToken(
    authCode.user_id,
    authCode.user.email,
    userRoles,
  );
  const accessToken = generateAccessToken(
    authCode.user_id,
    authCode.user.email,
    userRoles,
  );

  return { access_token: accessToken, refresh_token: refreshToken };
}

export async function authorizeRequest(queryParams: {
  client_id: string;
  redirect_uri: string;
  response_type: string;
  state?: any;
}) {
  const { client_id, redirect_uri, response_type, state } = queryParams;
  if (response_type !== 'code') {
    throw new UnauthorizedError('Only authorization code flow supported');
  }

  const client = await getClientById(client_id);
  if (!client.redirectUris.includes(redirect_uri)) {
    throw new ConflictError('Invalid redirect URI');
  }

  return {
    clientId: client_id,
    redirectUri: redirect_uri,
    state,
  };
}

export async function approveAuthorization(
  userId: string,
  clientId: string,
  redirect_uri: string,
  state?: any,
) {
  const code = await generateAuthCode(userId, clientId);
  const url = new URL(redirect_uri);
  url.searchParams.set('code', code.code);

  if (state) url.searchParams.set('state', state);

  return url.toString();
}
