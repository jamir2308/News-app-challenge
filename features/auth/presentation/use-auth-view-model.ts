import { useMemo } from 'react';

import type { AuthState } from './use-auth-store';
import { useAuthStore } from './use-auth-store';

export const useAuthViewModel = () => {
  const hasHydrated = useAuthStore((s: AuthState) => s.hasHydrated);
  const isSignedIn = useAuthStore((s: AuthState) => s.isSignedIn);
  const email = useAuthStore((s: AuthState) => s.email);
  const signIn = useAuthStore((s: AuthState) => s.signIn);
  const signOut = useAuthStore((s: AuthState) => s.signOut);

  return useMemo(
    () => ({ hasHydrated, isSignedIn, email, signIn, signOut }),
    [email, hasHydrated, isSignedIn, signIn, signOut]
  );
};
