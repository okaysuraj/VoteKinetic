import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { Platform, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { adminApi, systemApi, type AdminMetrics } from '../../api/admin';
import { API_URL } from '../../config/api';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { DataState, StatGrid, DetailRow, Notice } from '../../components/ui/Details';
import { ListRow } from '../../components/ui/ListRow';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatDate, humanize } from '../../utils/format';
import { COLORS, TYPE } from '../../theme';

type StreamMode = 'connecting' | 'live' | 'polling';

interface LiveMetricsPayload {
  totalUsers?: number;
  totalElections?: number;
  totalVotes?: number;
}

export function GlobalMetricsScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const query = useQuery({
    queryKey: ['global-metrics', user?.uid],
    queryFn: () => adminApi.getMetrics(user!),
    enabled: !!user,
  });
  const billingQuery = useQuery({
    queryKey: ['system-billing', user?.uid],
    queryFn: () => systemApi.getBilling(user!),
    enabled: !!user,
  });

  const [liveOverrides, setLiveOverrides] = useState<LiveMetricsPayload | null>(null);
  const [streamMode, setStreamMode] = useState<StreamMode>('connecting');
  const [lastLiveAt, setLastLiveAt] = useState<number | null>(null);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    let eventSource: EventSource | null = null;
    let pollTimer: ReturnType<typeof setInterval> | null = null;

    const startPolling = () => {
      if (cancelled || pollTimer) return;
      setStreamMode('polling');
      pollTimer = setInterval(async () => {
        try {
          const fresh = await adminApi.getMetrics(user);
          if (!cancelled) {
            setLiveOverrides({
              totalUsers: fresh.totalUsers,
              totalElections: fresh.totalElections,
              totalVotes: fresh.totalVotes,
            });
            setLastLiveAt(Date.now());
          }
        } catch {
          // Keep last known snapshot until next poll interval.
        }
      }, 15_000);
    };

    const connect = async () => {
      if (Platform.OS !== 'web' || typeof EventSource === 'undefined') {
        startPolling();
        return;
      }
      try {
        const token = await user.getIdToken();
        if (cancelled) return;
        const url = `${API_URL}/admin/metrics/live?token=${encodeURIComponent(token)}`;
        eventSource = new EventSource(url);
        eventSource.onopen = () => {
          if (!cancelled) setStreamMode('live');
        };
        eventSource.onmessage = event => {
          if (cancelled) return;
          try {
            const parsed = JSON.parse(event.data) as LiveMetricsPayload;
            setLiveOverrides(prev => ({ ...prev, ...parsed }));
            setLastLiveAt(Date.now());
            setStreamMode('live');
          } catch {
            // Ignore malformed SSE frames.
          }
        };
        eventSource.onerror = () => {
          if (eventSource) {
            eventSource.close();
            eventSource = null;
          }
          startPolling();
        };
      } catch {
        startPolling();
      }
    };

    void connect();

    return () => {
      cancelled = true;
      if (eventSource) {
        eventSource.close();
        eventSource = null;
      }
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
      }
    };
  }, [user]);

  const metrics: AdminMetrics | undefined = query.data
    ? {
        ...query.data,
        ...(liveOverrides?.totalUsers !== undefined ? { totalUsers: liveOverrides.totalUsers } : {}),
        ...(liveOverrides?.totalElections !== undefined ? { totalElections: liveOverrides.totalElections } : {}),
        ...(liveOverrides?.totalVotes !== undefined ? { totalVotes: liveOverrides.totalVotes } : {}),
      }
    : undefined;

  const billing = billingQuery.data;
  const badgeLabel =
    streamMode === 'live' ? 'Live SSE' : streamMode === 'polling' ? 'Polling (15s)' : 'Connecting…';
  const badgeStatus = streamMode === 'live' ? 'live' : streamMode === 'polling' ? 'pending' : 'neutral';

  return (
    <Screen
      title="Your platform, by the numbers."
      subtitle="A current snapshot of activity, usage, and reach."
      onBack={() => goBack(navigation)}
      refreshControl={
        <RefreshControl
          refreshing={query.isRefetching || billingQuery.isRefetching}
          onRefresh={() => {
            void query.refetch();
            void billingQuery.refetch();
          }}
          tintColor={COLORS.civicBlue}
        />
      }
    >
      <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
        <View style={styles.badgeRow}>
          <StatusBadge status={badgeStatus} label={badgeLabel} />
          {lastLiveAt && (
            <Text style={TYPE.caption}>Stream updated {formatDate(lastLiveAt)}</Text>
          )}
        </View>

        <StatGrid
          items={[
            { label: 'Organizations', value: metrics?.totalOrganizations },
            { label: 'Elections', value: metrics?.totalElections },
            { label: 'Members', value: metrics?.totalUsers },
            { label: 'Registered voters', value: metrics?.totalVoters },
            { label: 'Votes recorded', value: metrics?.totalVotes },
            { label: 'Open elections', value: metrics?.activeElections },
          ]}
        />

        <Card title="Snapshot">
          <DetailRow label="System status" value={humanize(metrics?.systemHealth)} />
          <DetailRow label="Last received" value={formatDate(lastLiveAt || query.dataUpdatedAt)} />
        </Card>

        {billingQuery.isLoading ? (
          <Card title="Platform usage & billing">
            <Text style={TYPE.secondary}>Loading usage totals…</Text>
          </Card>
        ) : billingQuery.error ? (
          <Notice tone="error" title="Usage unavailable">
            {billingQuery.error.message || 'Couldn’t load platform usage totals.'}
          </Notice>
        ) : billing ? (
          <>
            <Card title="Platform usage & billing">
              <DetailRow label="Plan" value={humanize(billing.plan)} />
              <DetailRow label="Active voters" value={billing.currentCycle.activeVoters.toLocaleString()} />
              <DetailRow label="Total votes" value={billing.currentCycle.totalVotes.toLocaleString()} />
              <DetailRow label="Total elections" value={billing.currentCycle.totalElections.toLocaleString()} />
              <DetailRow label="Open elections" value={billing.currentCycle.activeElections.toLocaleString()} />
              <DetailRow label="Organizations" value={billing.currentCycle.totalOrganizations.toLocaleString()} />
              <DetailRow label="API requests" value={billing.currentCycle.apiRequests.toLocaleString()} />
              <DetailRow
                label="Amount due"
                value={`${billing.currentCycle.currency} ${billing.currentCycle.amountDue.toFixed(2)}`}
              />
            </Card>

            <Card title="Usage by organization">
              {billing.organizations.length ? (
                billing.organizations.map((org, index) => (
                  <ListRow
                    key={org.id}
                    title={org.name}
                    subtitle={`${org.members.toLocaleString()} member${org.members === 1 ? '' : 's'} · ${org.elections.toLocaleString()} election${org.elections === 1 ? '' : 's'}`}
                    trailing={<StatusBadge status="neutral" label={org.currency || 'USD'} showDot={false} size="sm" />}
                    last={index === billing.organizations.length - 1}
                  />
                ))
              ) : (
                <Text style={TYPE.secondary}>No organizations found.</Text>
              )}
            </Card>
          </>
        ) : null}

        <Button variant="secondary" onPress={() => navigation.navigate('PlatformSystemHealth')}>
          View system health
        </Button>
      </DataState>
    </Screen>
  );
}

const styles = StyleSheet.create({
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
});
