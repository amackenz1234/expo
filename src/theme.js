import { StyleSheet, Dimensions } from 'react-native';

export const COLORS = {
  bgDark: '#0f172a',
  bgCard: '#1e293b',
  primaryAccent: '#10b981',
  textMain: '#f8fafc',
  textMuted: '#94a3b8',
  borderColor: 'rgba(255, 255, 255, 0.1)',
  glassBg: 'rgba(30, 41, 59, 0.85)',
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  glassPanel: {
    backgroundColor: COLORS.glassBg,
    borderColor: COLORS.borderColor,
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
  },
  btnPrimary: {
    backgroundColor: COLORS.primaryAccent,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimaryText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  h1: {
    fontSize: 32,
    fontWeight: '600',
    color: COLORS.primaryAccent,
    marginBottom: 8,
  },
  p: {
    fontSize: 16,
    color: COLORS.textMuted,
  }
});
