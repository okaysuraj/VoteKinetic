import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BORDER, COLORS, RADIUS, SHADOW, TYPE } from '../../theme';

export function StatusHero({
  title,
  message,
  icon,
  tone = 'info',
}: {
  title: string;
  message: string;
  icon: ReactNode;
  tone?: 'info' | 'success' | 'warning' | 'error';
}) {
  const backgroundColor =
    tone === 'success'
      ? COLORS.greenTint
      : tone === 'warning'
        ? COLORS.amberTint
        : tone === 'error'
          ? COLORS.redTint
          : COLORS.blueTint;
  return (
    <View style={styles.container}>
      <View style={[styles.iconBox, { backgroundColor }]}>{icon}</View>
      <Text style={[TYPE.title, styles.center]}>{title}</Text>
      <Text style={[TYPE.secondary, styles.message]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 16, alignItems: 'center', gap: 14 },
  iconBox: {
    width: 78,
    height: 78,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOW.md,
  },
  center: { textAlign: 'center' },
  message: { textAlign: 'center', maxWidth: 420 },
});
