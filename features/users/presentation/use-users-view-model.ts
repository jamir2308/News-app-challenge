import { useMemo } from 'react';

import type { UsersState } from './use-users-store';
import { useUsersStore } from './use-users-store';

export const useUsersViewModel = () => {
  const users = useUsersStore((s: UsersState) => s.users);
  const isLoadingUsers = useUsersStore((s: UsersState) => s.isLoadingUsers);
  const usersError = useUsersStore((s: UsersState) => s.usersError);

  const fetchUsers = useUsersStore((s: UsersState) => s.fetchUsers);

  return useMemo(
    () => ({ users, isLoadingUsers, usersError, fetchUsers }),
    [fetchUsers, isLoadingUsers, users, usersError]
  );
};
