import type { ReactNode } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, TYPE } from '../../theme';
import { MobileTopBar, type MobileTopBarAction } from '../MobileTopBar';
import { EmptyState } from './EmptyState';

export function CollectionScreen<T>({
  title,
  subtitle,
  children,
  data,
  renderItem,
  keyExtractor,
  loading,
  error,
  onRefresh,
  refreshing = false,
  emptyTitle = 'Nothing here yet',
  emptyMessage,
  onBack,
  actions,
  bottom,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  data: T[];
  renderItem: (item: T, index: number) => ReactNode;
  keyExtractor: (item: T, index: number) => string;
  loading?: boolean;
  error?: string | null;
  onRefresh?: () => void;
  refreshing?: boolean;
  emptyTitle?: string;
  emptyMessage?: string;
  onBack?: () => void;
  actions?: MobileTopBarAction[];
  bottom?: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <MobileTopBar onBack={onBack} actions={actions || []} />
      <FlatList
        data={loading || error ? [] : data}
        renderItem={({ item, index }) => <>{renderItem(item, index)}</>}
        keyExtractor={keyExtractor}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        onRefresh={onRefresh}
        refreshing={refreshing}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + (bottom ? 124 : 32) }]}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text accessibilityRole="header" style={TYPE.largeTitle}>
              {title}
            </Text>
            {subtitle && <Text style={TYPE.secondary}>{subtitle}</Text>}
            {children}
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
        ListEmptyComponent={
          <EmptyState
            loading={loading}
            title={loading ? 'Loading…' : error ? 'Couldn’t load this list' : emptyTitle}
            message={error || emptyMessage}
            action={error && onRefresh ? 'Try again' : undefined}
            onAction={onRefresh}
          />
        }
      />
      {bottom}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  content: { paddingHorizontal: 18, paddingTop: 20, width: '100%', maxWidth: 680, alignSelf: 'center' },
  header: { gap: 14, marginBottom: 20 },
});
