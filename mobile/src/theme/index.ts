import { Platform, StyleSheet } from 'react-native';

/**
 * Brutalist Civic Monolith design tokens — 1:1 parity with web frontend.
 * Keep mobile/tailwind.config.js in sync with these semantic values.
 */
export const COLORS = {
  canvas: '#F4F4F0',
  paper: '#FFFFFF',
  ink: '#09090B',
  inkSecondary: '#52525B',
  inkMuted: '#71717A',
  wire: '#09090B',
  wireHairline: '#E2E2DC',
  wireSubtle: '#D4D4CE',
  civicBlue: '#0047FF',
  civicGreen: '#008A38',
  civicGreenBright: '#00C853',
  civicRed: '#CC0000',
  civicRedBright: '#FF3333',
  civicAmber: '#995C00',
  civicAmberBright: '#FF9900',
  blueTint: '#E8EFFF',
  greenTint: '#E6FAEE',
  redTint: '#FFEBEB',
  amberTint: '#FFF4E0',
} as const;

export const FONTS = {
  display: { fontFamily: 'SpaceGrotesk_600SemiBold' },
  displayBold: { fontFamily: 'SpaceGrotesk_700Bold' },
  sans: { fontFamily: 'PlusJakartaSans_400Regular' },
  sansMedium: { fontFamily: 'PlusJakartaSans_500Medium' },
  sansSemiBold: { fontFamily: 'PlusJakartaSans_600SemiBold' },
  sansBold: { fontFamily: 'PlusJakartaSans_700Bold' },
  mono: { fontFamily: 'SpaceMono_400Regular' },
  monoBold: { fontFamily: 'SpaceMono_700Bold' },
} as const;

export const TYPE = StyleSheet.create({
  largeTitle: { ...FONTS.displayBold, fontSize: 32, lineHeight: 36, letterSpacing: -0.9, color: COLORS.ink },
  title: { ...FONTS.displayBold, fontSize: 26, lineHeight: 30, letterSpacing: -0.6, color: COLORS.ink },
  heading: { ...FONTS.displayBold, fontSize: 19, lineHeight: 24, letterSpacing: -0.3, color: COLORS.ink },
  body: { ...FONTS.sans, fontSize: 16, lineHeight: 24, color: COLORS.ink },
  secondary: { ...FONTS.sans, fontSize: 14, lineHeight: 21, color: COLORS.inkSecondary },
  caption: { ...FONTS.mono, fontSize: 11, lineHeight: 16, letterSpacing: 0.3, color: COLORS.inkSecondary },
  label: { ...FONTS.monoBold, fontSize: 11, lineHeight: 15, letterSpacing: 0.8, textTransform: 'uppercase', color: COLORS.ink },
});

export const RADIUS = { small: 0, control: 0, card: 0, large: 2 } as const;

export const SHADOW = {
  none: { shadowColor: 'transparent', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0, shadowRadius: 0, elevation: 0 },
  sm: {
    shadowColor: '#09090B',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 2,
  },
  md: {
    shadowColor: '#09090B',
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  lg: {
    shadowColor: '#09090B',
    shadowOffset: { width: 5, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
  },
  blue: {
    shadowColor: '#0047FF',
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
} as const;

export const BORDER = {
  width: 2,
  thin: 1.5,
  hairline: 1,
} as const;

export const SPRING = { damping: 24, stiffness: 360, mass: 0.45, overshootClamping: true } as const;

/** Keep native monospace fallback accessible if needed for raw system readouts. */
export const SYSTEM_MONO = Platform.select({ ios: 'Menlo', default: 'monospace' });

/** Route membership is shared so every role gets the correct tab bar. */
export function navigationRole(role: string | null): 'voter' | 'admin' | 'super-admin' | 'observer' {
  if (role === 'SUPER_ADMIN') return 'super-admin';
  if (['ORG_ADMIN', 'ELECTION_ADMIN', 'ADMIN'].includes(role || '')) return 'admin';
  if (role === 'OBSERVER' || role === 'AUDITOR') return 'observer';
  return 'voter';
}
