import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 28,
  },
  header: {
    alignItems: 'center',
    gap: 10,
    position: 'relative',
  },
  langButton: {
    position: 'absolute',
    right: 0,
    top: 0,
    padding: 6,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
  },
  subtitle: {
    opacity: 0.75,
    textAlign: 'center',
  },
  form: {
    paddingTop: 44,
    gap: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    opacity: 0.8,
    marginTop: 10,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    fontSize: 16,
  },
  inputWrap: {
    height: 48,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputInner: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 0,
  },
  eyeButton: {
    marginLeft: 10,
    paddingVertical: 6,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    marginTop: 4,
    marginBottom: 6,
  },
  forgotText: {
    fontSize: 13,
    fontWeight: '600',
  },
  error: {
    color: '#ef4444',
    marginTop: 2,
  },
  primaryButton: {
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
  dividerText: {
    paddingHorizontal: 12,
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.8,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 18,
  },
  socialButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  footerRow: {
    marginTop: 26,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontSize: 13,
    fontWeight: '600',
  },
  footerLink: {
    fontSize: 13,
    fontWeight: '800',
  },
});

export default function StylesRoute() {
  return null;
}
