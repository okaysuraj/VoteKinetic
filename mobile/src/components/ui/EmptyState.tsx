import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { BORDER, COLORS, RADIUS, SHADOW, TYPE } from '../../theme';
import { Button } from './Button';

export function EmptyState({
  title,
  message,
  icon,
  loading,
  action,
  onAction,
}: {
  title: string;
  message?: string;
  icon?: ReactNode;
  loading?: boolean;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator color={COLORS.civicBlue} size="large" />
      ) : (
        icon && <View style={styles.icon}>{icon}</View>
      )}
      <Text style={[TYPE.heading, styles.center]}>{title}</Text>
      {!!message && <Text style={[TYPE.secondary, styles.center]}>{message}</Text>}
      {action && onAction && (
        <Button variant="secondary" onPress={onAction}>
          {action}
        </Button>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingVertical: 32, alignItems: 'center', gap: 12 },
  icon: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.small,
    backgroundColor: COLORS.blueTint,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.sm,
  },
  center: { textAlign: 'center' },
});
