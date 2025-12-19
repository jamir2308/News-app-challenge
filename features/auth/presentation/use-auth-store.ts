import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { FakeAuthRepository } from '@/features/auth/data/fake-auth-repository';
import type { AuthSession } from '@/features/auth/domain/session';
import { isSessionValid } from '@/features/auth/domain/session';

export type AuthState = {
  hasHydrated: boolean;
  session?: AuthSession;
  email?: string;

  isSignedIn: boolean;

  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
  refreshIfNeeded: () => Promise<void>;
};

const authRepo = new FakeAuthRepository();

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      hasHydrated: false,
      session: undefined,
      email: undefined,
      isSignedIn: false,

      signIn: async (email, password) => {
        const result = await authRepo.signIn(email, password);
        set({ session: result.session, email: result.session.email, isSignedIn: true });
      },

      signOut: () => {
        set({ session: undefined, email: undefined, isSignedIn: false });
      },

      refreshIfNeeded: async () => {
        const { session } = get();
        if (!session) return;
        if (isSessionValid(session)) return;

        const refreshed = await authRepo.refresh(session.refreshToken);
        set({
          session: {
            ...refreshed.session,
            email: session.email,
          },
          email: session.email,
          isSignedIn: true,
        });
      },
    }),
    {
      name: 'conexa-auth',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ session: state.session, email: state.email }),
    }
  )
);

useAuthStore.persist.onFinishHydration(() => {
  const { session } = useAuthStore.getState();
  useAuthStore.setState({ hasHydrated: true, isSignedIn: isSessionValid(session) });
});
