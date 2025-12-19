import { render } from '@testing-library/react-native';

import { UserCard } from '@/features/users/presentation/components/user-card';

describe('UserCard', () => {
  it('renders', () => {
    const { toJSON } = render(
      <UserCard
        user={{
          id: 1,
          firstname: 'John',
          lastname: 'Doe',
          email: 'john@doe.com',
          phone: '123',
        } as any}
      />
    );

    expect(toJSON()).toMatchSnapshot();
  });
});
