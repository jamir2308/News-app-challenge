import { fireEvent, render } from '@testing-library/react-native';

import { CategoryChips } from '@/features/news/presentation/components/category-chips';

describe('CategoryChips', () => {
  it('renders and allows selecting a category', () => {
    const onSelect = jest.fn();

    const { getByText, toJSON } = render(
      <CategoryChips
        categories={[
          { key: 'all', label: 'All' },
          { key: 'technology', label: 'Technology' },
        ]}
        selected={'all'}
        onSelect={onSelect}
      />
    );

    expect(toJSON()).toMatchSnapshot();

    fireEvent.press(getByText('Technology'));
    expect(onSelect).toHaveBeenCalledWith('technology');
  });
});
