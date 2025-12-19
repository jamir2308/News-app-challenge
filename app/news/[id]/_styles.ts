import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  centerText: {
    opacity: 0.85,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
  },
  content: {
    paddingBottom: 24,
  },
  hero: {
    padding: 16,
  },
  image: {
    width: '100%',
    height: 260,
    borderRadius: 20,
  },
  meta: {
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    lineHeight: 28,
    marginTop: 8,
  },
  description: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
  },
  body: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    opacity: 0.98,
  },
  textBlock: {
    paddingHorizontal: 16,
  },
  favoriteFab: {
    position: 'absolute',
    right: 26,
    bottom: 26,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderWidth: 1,
  },
  linkButton: {
    marginTop: 16,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  linkText: {
    fontWeight: '800',
  },
});

export default function StylesRoute() {
  return null;
}
