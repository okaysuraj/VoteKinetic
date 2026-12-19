import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { BORDER, COLORS } from '../../theme';

/**
 * Brutalist Civic Monolith surface — crisp solid paper with 2px ink border
 * instead of translucent iOS frosted blur.
 */
export function MaterialSurface({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.surface, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  surface: {
    backgroundColor: COLORS.paper,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
  },
});
