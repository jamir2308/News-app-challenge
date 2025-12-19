import type { AuthRepository } from '../domain/auth-repository';
import type { AuthSession } from '../domain/session';

const randomToken = () => {
  return `${Math.random().toString(36).slice(2)}.${Math.random().toString(36).slice(2)}.${Date.now()}`;
};

const ACCESS_TTL_MS = 5 * 60 * 1000;

export class FakeAuthRepository implements AuthRepository {
  async signIn(email: string, password: string) {
    if (!email.trim() || !password.trim()) {
      throw new Error('Missing credentials');
    }

    const now = Date.now();
    const session: AuthSession = {
      email: email.trim(),
      accessToken: randomToken(),
      refreshToken: randomToken(),
      expiresAt: now + ACCESS_TTL_MS,
    };

    return { session };
  }

  async refresh(refreshToken: string) {
    if (!refreshToken.trim()) {
      throw new Error('Missing refresh token');
    }

    const now = Date.now();
    const session: AuthSession = {
      email: '',
      accessToken: randomToken(),
      refreshToken,
      expiresAt: now + ACCESS_TTL_MS,
    };

    return { session };
  }
}
