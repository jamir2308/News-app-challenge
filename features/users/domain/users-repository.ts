import type { User } from './user';

export interface UsersRepository {
  getUsers(): Promise<User[]>;
  getUser(id: number): Promise<User>;
}
