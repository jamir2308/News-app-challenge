import type { User } from '../domain/user';
import type { UsersRepository } from '../domain/users-repository';

import { jsonplaceholder } from './jsonplaceholder';
import { mapJsonplaceholderUserToUser } from './jsonplaceholder.mapper';

export class JsonplaceholderUsersRepository implements UsersRepository {
  async getUsers(): Promise<User[]> {
    const users = await jsonplaceholder.getUsers();
    return users.map(mapJsonplaceholderUserToUser);
  }

  async getUser(id: number): Promise<User> {
    const user = await jsonplaceholder.getUser(id);
    return mapJsonplaceholderUserToUser(user);
  }
}
