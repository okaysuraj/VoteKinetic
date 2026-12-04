import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

const Preferences = createContext({ reduceMotion: true, reduceTransparency: true, highContrast: false });

/** Listen live: changing an accessibility setting must not require a restart. */
export function InterfacePreferencesProvider({ children }: { children: ReactNode }) {
  const [reduceMotion, setReduceMotion] = useState(true);
  const [reduceTransparency, setReduceTransparency] = useState(true);
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    let mounted = true;
    const subscriptions = [AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion)];
    AccessibilityInfo.isReduceMotionEnabled().then(value => mounted && setReduceMotion(value)).catch(() => {});
    if (Platform.OS === 'ios') {
      AccessibilityInfo.isDarkerSystemColorsEnabled().then(value => mounted && setHighContrast(value)).catch(() => {});
      subscriptions.push(AccessibilityInfo.addEventListener('darkerSystemColorsChanged', setHighContrast));
      AccessibilityInfo.isReduceTransparencyEnabled().then(value => mounted && setReduceTransparency(value)).catch(() => {});
      subscriptions.push(AccessibilityInfo.addEventListener('reduceTransparencyChanged', setReduceTransparency));
    } else if (Platform.OS !== 'web') {
      setReduceTransparency(false);
      AccessibilityInfo.isHighTextContrastEnabled().then(value => mounted && setHighContrast(value)).catch(() => {});
      subscriptions.push(AccessibilityInfo.addEventListener('highTextContrastChanged', setHighContrast));
    }
    const mediaQueries = Platform.OS === 'web' && typeof window !== 'undefined' ? [
      { query: '(prefers-reduced-motion: reduce)', update: setReduceMotion },
      { query: '(prefers-reduced-transparency: reduce)', update: setReduceTransparency },
      { query: '(prefers-contrast: more)', update: setHighContrast },
    ].map(({ query, update }) => {
      const media = window.matchMedia(query);
      const listener = () => update(media.matches);
      listener();
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    }) : [];
    return () => {
      mounted = false;
      subscriptions.forEach(subscription => subscription.remove());
      mediaQueries.forEach(remove => remove());
    };
  }, []);

  return <Preferences.Provider value={{ reduceMotion, reduceTransparency, highContrast }}>{children}</Preferences.Provider>;
}

export const useInterfacePreferences = () => useContext(Preferences);
