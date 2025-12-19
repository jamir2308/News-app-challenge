import { render } from '@testing-library/react-native';
import { Text } from 'react-native';

import { ThemedView } from '@/shared/components/themed-view';

describe('ThemedView', () => {
  it('renders children', () => {
    const { toJSON, getByText } = render(
      <ThemedView>
        <Text>Hello</Text>
      </ThemedView>
    );

    expect(getByText('Hello')).toBeTruthy();
    expect(toJSON()).toMatchSnapshot();
  });
});
