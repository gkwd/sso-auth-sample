export interface OAuthClient {
  clientId: string;
  clientSecret: string;
  allowedRedirectUris: string[];
  name: string;
}

export const oauthClients: Record<string, OAuthClient> = {
  todo: {
    clientId: 'todo',
    clientSecret: 'your-secret-key-change-in-prod',
    allowedRedirectUris: [
      'http://localhost:3001/auth/callback',
      'http://localhost:3001/callback',
    ],
    name: 'Todo Service',
  },
};

export function getClient(clientId: string): OAuthClient | null {
  return oauthClients[clientId] || null;
}

export function validateRedirectUri(
  clientId: string,
  redirectUri: string,
): boolean {
  const client = getClient(clientId);
  if (!client) return false;
  return client.allowedRedirectUris.includes(redirectUri);
}
