import { fireEvent, render } from '@testing-library/react-native';

import { SearchBar } from '@/shared/components/search-bar';

describe('SearchBar', () => {
  it('renders and clears value when clear icon pressed', () => {
    const onChangeText = jest.fn();

    const { getByTestId, toJSON } = render(
      <SearchBar value={'hello'} onChangeText={onChangeText} placeholder={'Search…'} />
    );

    expect(toJSON()).toMatchSnapshot();

    fireEvent.press(getByTestId('searchbar-clear'));
    expect(onChangeText).toHaveBeenCalledWith('');
  });
});
