import { fireEvent, render } from '@testing-library/react-native';

import { NewsCard } from '@/features/news/presentation/components/news-card';

describe('NewsCard', () => {
  it('renders and triggers handlers', () => {
    const onPress = jest.fn();
    const onToggleFavorite = jest.fn();

    const { getByTestId, toJSON } = render(
      <NewsCard
        article={{
          id: 'a1',
          title: 'Title',
          description: 'Description',
          content: 'Content',
          imageUrl: 'https://example.com/img.jpg',
          link: 'https://example.com',
          source: 'Source',
          publishedAt: '2025-01-01',
          categories: ['all'],
        }}
        isFavorite={false}
        onPress={onPress}
        onToggleFavorite={onToggleFavorite}
        categoryLabel={'All'}
      />
    );

    expect(toJSON()).toMatchSnapshot();

    fireEvent.press(getByTestId('newscard-root'));
    expect(onPress).toHaveBeenCalled();

    fireEvent.press(getByTestId('newscard-favorite'));
    expect(onToggleFavorite).toHaveBeenCalled();
  });
});
