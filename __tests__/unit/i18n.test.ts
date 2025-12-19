import { i18n, setAppLanguage } from '@/shared/i18n';

describe('i18n', () => {
  it('switches languages between en and es', async () => {
    await setAppLanguage('es');
    expect(i18n.language.toLowerCase().startsWith('es')).toBe(true);

    await setAppLanguage('en');
    expect(i18n.language.toLowerCase().startsWith('en')).toBe(true);
  });
});
