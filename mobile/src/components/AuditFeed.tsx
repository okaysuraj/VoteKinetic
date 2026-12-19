import { useState } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { adminApi } from '../api/admin';
import { CollectionScreen } from './ui/CollectionScreen';
import { Screen } from './ui/Screen';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { TextField } from './ui/TextField';
import { PressableSurface } from './ui/PressableSurface';
import { DetailRow } from './ui/Details';
import { ScopePicker } from './ScopePicker';
import { useInterfacePreferences } from '../context/InterfacePreferences';
import { BORDER, COLORS, FONTS, RADIUS, SHADOW, TYPE } from '../theme';
import { formatDate, humanize } from '../utils/format';

export function AuditFeed({
  title,
  subtitle,
  electionHistory = false,
}: {
  title: string;
  subtitle: string;
  electionHistory?: boolean;
}) {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const { reduceMotion } = useInterfacePreferences();
  const [id, setId] = useState(params?.electionId);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any>(null);
  const query = useQuery({
    queryKey: ['audit-feed', page, user?.uid],
    queryFn: () => adminApi.getAuditLogs(user!, { limit: 25, offset: page * 25 }),
    enabled: !!user && (!electionHistory || !!id),
  });
  const logs = (query.data?.logs || []).filter(
    log =>
      (!electionHistory || log.entityId === id || log.details?.electionId === id) &&
      ((log.action || '') + ' ' + (log.user?.email || '')).toLowerCase().includes(search.toLowerCase()),
  );

  if (electionHistory && !id) {
    return (
      <Screen title={title} subtitle={subtitle} onBack={() => navigation.goBack()}>
        <ScopePicker kind="election" onSelect={setId} />
      </Screen>
    );
  }

  return (
    <>
      <CollectionScreen
        title={title}
        subtitle={subtitle}
        onBack={() => navigation.goBack()}
        data={logs}
        keyExtractor={(log: any, index) => log.id || String(index)}
        loading={query.isLoading}
        error={query.error?.message}
        refreshing={query.isRefetching}
        onRefresh={() => void query.refetch()}
        emptyTitle="No events on this page"
        emptyMessage="Try the next page, clear your search, or return later."
        renderItem={(log: any) => (
          <PressableSurface
            accessibilityLabel={'View ' + humanize(log.action)}
            onPress={() => setSelected(log)}
            style={styles.logCard}
          >
            <Text style={TYPE.heading}>{humanize(log.action)}</Text>
            <Text style={TYPE.secondary}>{log.user?.displayName || log.user?.email || humanize(log.entityType)}</Text>
            <Text style={TYPE.caption}>{formatDate(log.createdAt)}</Text>
          </PressableSurface>
        )}
      >
        <TextField
          value={search}
          onChangeText={setSearch}
          placeholder="Search this page"
          accessibilityLabel="Search audit events on this page"
        />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <Button size="sm" variant="secondary" disabled={page === 0} onPress={() => setPage(page - 1)}>
            Previous
          </Button>
          <Text style={TYPE.label}>Page {page + 1}</Text>
          <Button
            size="sm"
            variant="secondary"
            disabled={(page + 1) * 25 >= (query.data?.total || 0)}
            onPress={() => setPage(page + 1)}
          >
            Next
          </Button>
        </View>
      </CollectionScreen>
      <Modal
        visible={!!selected}
        presentationStyle="pageSheet"
        animationType={reduceMotion ? 'fade' : 'slide'}
        onRequestClose={() => setSelected(null)}
      >
        <Screen title="Event details" subtitle={humanize(selected?.action)} onBack={() => setSelected(null)}>
          <Card>
            <DetailRow label="Recorded" value={formatDate(selected?.createdAt)} />
            <DetailRow label="Person" value={selected?.user?.email || 'System'} />
            <DetailRow label="Category" value={humanize(selected?.entityType)} />
          </Card>
          <Card title="Record">
            <Text selectable style={styles.json}>
              {JSON.stringify(selected?.details || {}, null, 2)}
            </Text>
          </Card>
          <Button onPress={() => setSelected(null)}>Done</Button>
        </Screen>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  logCard: {
    backgroundColor: COLORS.paper,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    padding: 16,
    gap: 6,
    ...SHADOW.sm,
  },
  json: {
    ...FONTS.mono,
    color: COLORS.ink,
    fontSize: 12,
    lineHeight: 19,
  },
});
