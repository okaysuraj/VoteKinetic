import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { BORDER, COLORS, FONTS, RADIUS, SHADOW } from '../../theme';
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

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  icon,
  fullWidth,
  isLoading,
  loading,
  disabled,
  onPress,
  style,
  accessibilityLabel,
}: ButtonProps) {
  const busy = !!(isLoading || loading);
  const isGhost = variant === 'ghost' || variant === 'destructive';
  const isPrimary = variant === 'primary';
  const isCivic = variant === 'civic';
  const isDanger = variant === 'danger';
  const isOutline = variant === 'outline';

  const backgroundColor = isPrimary
    ? COLORS.ink
    : isCivic
      ? COLORS.civicBlue
      : isDanger
        ? COLORS.civicRed
        : isGhost
          ? 'transparent'
          : isOutline
            ? COLORS.canvas
            : COLORS.paper;

  const color =
    isPrimary || isCivic || isDanger
      ? COLORS.paper
      : variant === 'destructive'
        ? COLORS.civicRed
        : variant === 'ghost'
          ? COLORS.civicBlue
          : COLORS.ink;

  const borderColor = isDanger ? COLORS.ink : COLORS.wire;

  return (
    <PressableSurface
      onPress={onPress}
      disabled={disabled || busy}
      pressOffset={isGhost ? 0 : 2}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ busy }}
      style={[
        styles.base,
        !isGhost && styles.bordered,
        !isGhost && !disabled && SHADOW.sm,
        {
          backgroundColor,
          borderColor: isGhost ? 'transparent' : borderColor,
          minHeight: size === 'lg' ? 54 : size === 'sm' ? 40 : 48,
          paddingVertical: size === 'sm' ? 8 : 12,
          paddingHorizontal: size === 'sm' ? 14 : 20,
        },
        fullWidth && { width: '100%' },
        style,
      ]}
    >
      {busy ? <ActivityIndicator color={color} /> : iconLeft}
      <Text style={[styles.label, { color, fontSize: size === 'sm' ? 12 : 14 }]}>{children}</Text>
      {!busy && (iconRight || icon) && <View>{iconRight || icon}</View>}
    </PressableSurface>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.control,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  bordered: {
    borderWidth: BORDER.width,
  },
  label: {
    ...FONTS.displayBold,
    textAlign: 'center',
    flexShrink: 1,
    letterSpacing: 0.3,
    lineHeight: 20,
  },
});
