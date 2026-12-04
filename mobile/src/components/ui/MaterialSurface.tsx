import type { ReactNode } from 'react';
import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { useInterfacePreferences } from '../../context/InterfacePreferences';
import { COLORS } from '../../theme';

export function MaterialSurface({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { reduceTransparency, highContrast } = useInterfacePreferences();
  // Android uses an opaque material; it remains legible without experimental blur targets.
  return (
    <View style={[styles.surface, highContrast && styles.contrast, style]}>
      {!reduceTransparency && !highContrast && Platform.OS !== 'android' && (
        <BlurView pointerEvents="none" tint="systemChromeMaterialLight" intensity={70} style={StyleSheet.absoluteFill} />
      )}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, {
        backgroundColor: reduceTransparency || highContrast || Platform.OS === 'android' ? COLORS.paper : 'rgba(255,255,255,0.78)',
      }]} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  surface: { overflow: 'hidden' },
  contrast: { borderWidth: 1, borderColor: COLORS.ink },
});
