import { render } from '@testing-library/react-native';

import { ThemedText } from '@/shared/components/themed-text';

describe('ThemedText', () => {
  it('renders different variants', () => {
    const { toJSON } = render(
      <>
        <ThemedText>Default</ThemedText>
        <ThemedText type="title">Title</ThemedText>
        <ThemedText type="subtitle">Subtitle</ThemedText>
        <ThemedText type="defaultSemiBold">SemiBold</ThemedText>
        <ThemedText type="link">Link</ThemedText>
      </>
    );

    expect(toJSON()).toMatchSnapshot();
  });
});
