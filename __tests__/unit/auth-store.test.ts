import { useAuthStore } from '@/features/auth/presentation/use-auth-store';

describe('auth store', () => {
  beforeEach(() => {
    useAuthStore.setState({ hasHydrated: true, session: undefined, email: undefined, isSignedIn: false });
  });

  it('signIn creates a session and marks user signed in', async () => {
    await useAuthStore.getState().signIn('test@example.com', '123');

    const state = useAuthStore.getState();
    expect(state.isSignedIn).toBe(true);
    expect(state.email).toBe('test@example.com');
    expect(state.session?.accessToken).toBeTruthy();
    expect(state.session?.refreshToken).toBeTruthy();
    expect(typeof state.session?.expiresAt).toBe('number');
  });

  it('signOut clears session', async () => {
    await useAuthStore.getState().signIn('test@example.com', '123');
    useAuthStore.getState().signOut();

    const state = useAuthStore.getState();
    expect(state.isSignedIn).toBe(false);
    expect(state.session).toBeUndefined();
  });
});
