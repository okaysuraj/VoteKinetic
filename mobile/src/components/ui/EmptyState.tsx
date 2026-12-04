import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { COLORS, TYPE } from '../../theme';
import { Button } from './Button';

export function EmptyState({ title, message, icon, loading, action, onAction }: {
  title: string; message?: string; icon?: ReactNode; loading?: boolean; action?: string; onAction?: () => void;
}) {
  return <View style={styles.container}>
    {loading ? <ActivityIndicator color={COLORS.civicBlue} size="large" /> : icon && <View style={styles.icon}>{icon}</View>}
    <Text style={[TYPE.heading, styles.center]}>{title}</Text>
    {!!message && <Text style={[TYPE.secondary, styles.center]}>{message}</Text>}
    {action && onAction && <Button variant="secondary" onPress={onAction}>{action}</Button>}
  </View>;
}
const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingVertical: 36, alignItems: 'center', gap: 12 },
  icon: { width: 60, height: 60, borderRadius: 20, backgroundColor: COLORS.blueTint, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
});
