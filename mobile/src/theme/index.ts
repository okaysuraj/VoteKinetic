import { Platform, StyleSheet } from 'react-native';

/** Shared native design language. Keep Tailwind's semantic colors in sync. */
export const COLORS = {
  canvas: '#F2F2F7',
  paper: '#FFFFFF',
  ink: '#1C1C1E',
  inkSecondary: '#636366',
  inkMuted: '#6C6C70',
  wire: '#D1D1D6',
  wireHairline: '#E5E5EA',
  wireSubtle: '#D1D1D6',
  civicBlue: '#0066CC',
  civicGreen: '#248A3D',
  civicRed: '#C9342B',
  civicAmber: '#956000',
  blueTint: '#EAF3FF',
  greenTint: '#EAF6ED',
  redTint: '#FFF0EF',
  amberTint: '#FFF5E0',
} as const;

const systemFont = Platform.select({ ios: 'System', web: 'system-ui', default: 'sans-serif' });
export const FONTS = {
  display: { fontFamily: systemFont, fontWeight: '400' },
  displayBold: { fontFamily: systemFont, fontWeight: '700' },
  sans: { fontFamily: systemFont, fontWeight: '400' },
  sansMedium: { fontFamily: systemFont, fontWeight: '500' },
  sansSemiBold: { fontFamily: systemFont, fontWeight: '600' },
  sansBold: { fontFamily: systemFont, fontWeight: '700' },
  mono: { fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }), fontWeight: '400' },
  monoBold: { fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }), fontWeight: '700' },
} as const;

export const TYPE = StyleSheet.create({
  largeTitle: { ...FONTS.sansBold, fontSize: 34, lineHeight: 40, letterSpacing: -1.1, color: COLORS.ink },
  title: { ...FONTS.sansBold, fontSize: 28, lineHeight: 34, letterSpacing: -0.7, color: COLORS.ink },
  heading: { ...FONTS.sansSemiBold, fontSize: 20, lineHeight: 26, letterSpacing: -0.3, color: COLORS.ink },
  body: { ...FONTS.sans, fontSize: 17, lineHeight: 25, color: COLORS.ink },
  secondary: { ...FONTS.sans, fontSize: 15, lineHeight: 22, color: COLORS.inkSecondary },
  caption: { ...FONTS.sansMedium, fontSize: 13, lineHeight: 18, letterSpacing: 0.1, color: COLORS.inkSecondary },
});

export const RADIUS = { small: 10, control: 14, card: 22, large: 30 } as const;
export const SPRING = { damping: 24, stiffness: 280, mass: 0.5, overshootClamping: true } as const;

/** Route membership is shared so every role gets the correct tab bar. */
export function navigationRole(role: string | null): 'voter' | 'admin' | 'super-admin' | 'observer' {
  if (role === 'SUPER_ADMIN') return 'super-admin';
  if (['ORG_ADMIN', 'ELECTION_ADMIN', 'ADMIN'].includes(role || '')) return 'admin';
  if (role === 'OBSERVER') return 'observer';
  return 'voter';
}
