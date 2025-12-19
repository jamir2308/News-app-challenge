import type { AuthSession } from './session';

export type SignInResult = {
  session: AuthSession;
};

export type RefreshResult = {
  session: AuthSession;
};

export interface AuthRepository {
  signIn(email: string, password: string): Promise<SignInResult>;
  refresh(refreshToken: string): Promise<RefreshResult>;
}
