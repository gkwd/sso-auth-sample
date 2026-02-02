import { ForbiddenError } from '@errors/error-types';
import { generateAuthCode } from '@modules/auth-codes/auth-codes.service';
import * as userService from '@modules/users/users.service';
import { verifyPassword } from '@utils/password';

export async function createRedirectUrl(
  redirect_uri: string,
  code: string,
  state?: string,
) {
  const redirectUrl = new URL(redirect_uri);
  redirectUrl.searchParams.append('code', code);
  if (state) redirectUrl.searchParams.append('state', state);

  return redirectUrl;
}

export async function generateOauth(data: {
  email: string;
  password: string;
  client_id: string;
  redirect_uri: string;
  state: string;
}) {
  const user = await userService.getUserByEmail(data.email);
  const isValidPassword = await verifyPassword(data.password, user.password);
  if (!isValidPassword) throw new ForbiddenError('Invalid credentials');

  const code = await generateAuthCode(
    user.id,
    data.client_id,
    data.redirect_uri,
  );

  return code;
  //   const redirectUrl = new URL(data.redirect_uri);
  //   redirectUrl.searchParams.append('code', code.code);

  //   if (data.state) {
  //     redirectUrl.searchParams.append('state', data.state);
  //   }
  //   return redirectUrl;
}
