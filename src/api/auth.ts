const TOKEN_KEY = 'dealdesk.accessToken';

/**
 * Fake auth for local development.
 * In production this would come from the identity provider SDK
 * (e.g. a silent token acquisition call) instead of being generated here.
 */
export function getAccessToken(): string {
  let token = localStorage.getItem(TOKEN_KEY);
  if (!token) {
    token = `dev-token-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem(TOKEN_KEY, token);
  }
  return token;
}
