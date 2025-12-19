import { create } from 'zustand';

import { JsonplaceholderUsersRepository } from '../data/jsonplaceholder-users-repository';
import type { User } from '../domain/user';
import type { UsersRepository } from '../domain/users-repository';

export type UsersState = {
  users: User[];

  isLoadingUsers: boolean;
  usersError?: string;

  fetchUsers: (force?: boolean) => Promise<void>;
};

const usersRepo: UsersRepository = new JsonplaceholderUsersRepository();

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return 'Unknown error';
};

export const useUsersStore = create<UsersState>()((set, get) => ({
  users: [],
  isLoadingUsers: false,
  usersError: undefined,

  fetchUsers: async (force) => {
    if (!force && get().users.length > 0) return;

    set({ isLoadingUsers: true, usersError: undefined });
    try {
      const users = await usersRepo.getUsers();
      set({ users, isLoadingUsers: false });
    } catch (error) {
      set({ usersError: getErrorMessage(error), isLoadingUsers: false });
    }
  },
}));
