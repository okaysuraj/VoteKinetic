// Custom Typography Loader and Civic Design Tokens for React Native.

// Direct font imports keep unused weights out of the native bundle.
import { useFonts } from 'expo-font';
import { SpaceGrotesk_400Regular } from '@expo-google-fonts/space-grotesk/400Regular';
import { SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk/700Bold';
import { PlusJakartaSans_400Regular } from '@expo-google-fonts/plus-jakarta-sans/400Regular';
import { PlusJakartaSans_500Medium } from '@expo-google-fonts/plus-jakarta-sans/500Medium';
import { PlusJakartaSans_600SemiBold } from '@expo-google-fonts/plus-jakarta-sans/600SemiBold';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans/700Bold';
import { SpaceMono_400Regular } from '@expo-google-fonts/space-mono/400Regular';
import { SpaceMono_700Bold } from '@expo-google-fonts/space-mono/700Bold';

/**
 * Hook to asynchronously load brutalist and civic typography families into Expo runtime.
 *
 * @returns Object with fontsLoaded boolean and fontError object
 */
export function useBrutalistFonts() {

  const [fontsLoaded, fontError] = useFonts({
    SpaceGrotesk: SpaceGrotesk_400Regular,
    'SpaceGrotesk-Bold': SpaceGrotesk_700Bold,
    PlusJakartaSans: PlusJakartaSans_400Regular,
    'PlusJakartaSans-Medium': PlusJakartaSans_500Medium,
    'PlusJakartaSans-SemiBold': PlusJakartaSans_600SemiBold,
    'PlusJakartaSans-Bold': PlusJakartaSans_700Bold,
    SpaceMono: SpaceMono_400Regular,
    'SpaceMono-Bold': SpaceMono_700Bold,
  });

  return { fontsLoaded, fontError };
}

// Design token constants for use in StyleSheet.create() patterns
export const CIVIC_TOKENS = {
  canvas: '#F4F4F0',
  paper: '#FFFFFF',
  ink: '#09090B',
  inkSecondary: '#52525B',
  inkMuted: '#71717A',
  wire: '#09090B',
  wireHairline: '#E2E2DC',
  wireSubtle: '#D4D4CE',
  civicBlue: '#0047FF',
  civicGreen: '#00C853',
  civicRed: '#FF3333',
  civicAmber: '#FF9900',
} as const;

// Typography style helpers
export const FONTS = {
  display: { fontFamily: 'SpaceGrotesk' },
  displayBold: { fontFamily: 'SpaceGrotesk-Bold' },
  sans: { fontFamily: 'PlusJakartaSans' },
  sansMedium: { fontFamily: 'PlusJakartaSans-Medium' },
  sansSemiBold: { fontFamily: 'PlusJakartaSans-SemiBold' },
  sansBold: { fontFamily: 'PlusJakartaSans-Bold' },
  mono: { fontFamily: 'SpaceMono' },
  monoBold: { fontFamily: 'SpaceMono-Bold' },
} as const;
