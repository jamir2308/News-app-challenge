import type { User } from '../domain/user';
import type { User as JsonplaceholderUser } from './jsonplaceholder.types';

export const mapJsonplaceholderUserToUser = (u: JsonplaceholderUser): User => {
  return {
    id: u.id,
    firstname: u.firstname,
    lastname: u.lastname,
    email: u.email,
    phone: u.phone,
    website: u.website,
    birthDate: u.birthDate,
  };
};
