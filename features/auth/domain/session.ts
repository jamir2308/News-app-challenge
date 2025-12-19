export type AuthSession = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  email: string;
};

export const isSessionValid = (session: AuthSession | undefined, now = Date.now()) => {
  if (!session) return false;
  return session.expiresAt > now;
};
