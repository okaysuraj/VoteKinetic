import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { COLORS, FONTS, RADIUS } from '../../theme';
import { PressableSurface } from './PressableSurface';

export interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'civic' | 'danger' | 'destructive' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  icon?: ReactNode;
  fullWidth?: boolean;
  isLoading?: boolean;
  loading?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export function Button({ children, variant = 'primary', size = 'md', iconLeft, iconRight, icon, fullWidth,
  isLoading, loading, disabled, onPress, style, accessibilityLabel }: ButtonProps) {
  const busy = !!(isLoading || loading);
  const filled = ['primary', 'civic', 'danger'].includes(variant);
  const color = filled ? COLORS.paper : variant === 'destructive' ? COLORS.civicRed : COLORS.civicBlue;
  const backgroundColor = filled ? variant === 'danger' ? COLORS.civicRed : COLORS.civicBlue
    : variant === 'ghost' || variant === 'destructive' ? 'transparent' : COLORS.blueTint;
  return (
    <PressableSurface onPress={onPress} disabled={disabled || busy} accessibilityLabel={accessibilityLabel}
      accessibilityState={{ busy }} style={[styles.base, { backgroundColor, minHeight: size === 'lg' ? 54 : 44 },
        fullWidth && { width: '100%' }, style]}>
      {busy ? <ActivityIndicator color={color} /> : iconLeft}
      <Text style={[styles.label, { color, fontSize: size === 'sm' ? 15 : 17 }]}>{children}</Text>
      {!busy && (iconRight || icon) && <View>{iconRight || icon}</View>}
    </PressableSurface>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: RADIUS.control, borderCurve: 'continuous', paddingHorizontal: 20, paddingVertical: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  label: { ...FONTS.sansSemiBold, textAlign: 'center', flexShrink: 1, lineHeight: 22 },
});
