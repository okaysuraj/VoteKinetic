import React from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator, StyleSheet, ViewStyle } from 'react-native';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export interface BrutalistButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'civic' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  isLoading?: boolean;
  loading?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

const SIZE_CONFIG = {
  sm: { fontSize: 10, paddingH: 12, paddingV: 6, gap: 6, borderWidth: 1.5 },
  md: { fontSize: 11, paddingH: 20, paddingV: 10, gap: 8, borderWidth: 2 },
  lg: { fontSize: 13, paddingH: 28, paddingV: 14, gap: 10, borderWidth: 2 },
};

const VARIANT_CONFIG = {
  primary: {
    bg: CIVIC_TOKENS.ink,
    text: CIVIC_TOKENS.paper,
    border: CIVIC_TOKENS.ink,
    shadowColor: CIVIC_TOKENS.ink,
  },
  civic: {
    bg: CIVIC_TOKENS.civicBlue,
    text: '#FFFFFF',
    border: CIVIC_TOKENS.civicBlue,
    shadowColor: CIVIC_TOKENS.civicBlue,
  },
  secondary: {
    bg: CIVIC_TOKENS.paper,
    text: CIVIC_TOKENS.ink,
    border: CIVIC_TOKENS.ink,
    shadowColor: CIVIC_TOKENS.ink,
  },
  outline: {
    bg: CIVIC_TOKENS.paper,
    text: CIVIC_TOKENS.ink,
    border: CIVIC_TOKENS.ink,
    shadowColor: CIVIC_TOKENS.ink,
  },
  danger: {
    bg: CIVIC_TOKENS.civicRed,
    text: '#FFFFFF',
    border: CIVIC_TOKENS.civicRed,
    shadowColor: CIVIC_TOKENS.civicRed,
  },
  ghost: {
    bg: 'transparent',
    text: CIVIC_TOKENS.ink,
    border: 'transparent',
    shadowColor: 'transparent',
  },
};

export const BrutalistButton: React.FC<BrutalistButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  icon,
  fullWidth = false,
  isLoading = false,
  loading = false,
  disabled = false,
  onPress,
  style,
}) => {
  const sizeConfig = SIZE_CONFIG[size];
  const variantConfig = VARIANT_CONFIG[variant];
  const resolvedIconRight = iconRight || icon;
  const isBusy = isLoading || loading;
  const isDisabled = disabled || isBusy;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={[
        styles.base,
        {
          backgroundColor: variantConfig.bg,
          borderColor: variantConfig.border,
          borderWidth: sizeConfig.borderWidth,
          paddingHorizontal: sizeConfig.paddingH,
          paddingVertical: sizeConfig.paddingV,
          gap: sizeConfig.gap,
          // Brutal shadow offset
          shadowColor: variantConfig.shadowColor,
          shadowOffset: { width: 3, height: 3 },
          shadowOpacity: variantConfig.shadowColor === 'transparent' ? 0 : 1,
          shadowRadius: 0,
          elevation: variantConfig.shadowColor === 'transparent' ? 0 : 4,
        },
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {isBusy ? (
        <ActivityIndicator size="small" color={variantConfig.text} />
      ) : (
        iconLeft && <View style={styles.iconWrap}>{iconLeft}</View>
      )}
      <Text
        style={[
          styles.label,
          {
            color: variantConfig.text,
            fontSize: sizeConfig.fontSize,
          },
        ]}
      >
        {children}
      </Text>
      {!isLoading && resolvedIconRight && (
        <View style={styles.iconWrap}>{resolvedIconRight}</View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontFamily: 'SpaceGrotesk-Bold',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    textAlign: 'center',
  },
  iconWrap: {
    flexShrink: 0,
  },
});
