import { goBack } from '../../navigation/helpers';
import { RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { Activity } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { systemApi } from '../../api/admin';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Card } from '../../components/ui/Card';
import { DataState, StatGrid, DetailRow } from '../../components/ui/Details';
import { formatDate, humanize } from '../../utils/format';
import { COLORS } from '../../theme';

export function PlatformSystemHealthScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const query = useQuery({
    queryKey: ['system-health', user?.uid],
    queryFn: () => systemApi.getHealth(user!),
    enabled: !!user,
    refetchInterval: 30000,
  });
  const health = query.data;
  const connected = health?.dbConnection?.toUpperCase() === 'CONNECTED';
  const latencyLabel =
    health?.dbLatencyMs != null ? `${health.dbLatencyMs} ms` : undefined;

  return (
    <Screen
      title="System health"
      subtitle="A live check on the services behind VoteKinetic."
      onBack={() => goBack(navigation)}
      refreshControl={
        <RefreshControl refreshing={query.isRefetching} onRefresh={() => void query.refetch()} tintColor={COLORS.civicBlue} />
      }
    >
      <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
        <StatusHero
          tone={connected ? 'success' : 'warning'}
          icon={<Activity size={36} color={connected ? COLORS.civicGreen : COLORS.civicAmber} />}
          title={connected ? 'Database connected.' : 'Database needs attention.'}
          message="This page checks the server’s database connection, query latency, process uptime, and memory usage."
        />
        <StatGrid
          items={[
            { label: 'Process uptime', value: health ? Math.floor(health.uptime / 60) + ' min' : undefined },
            {
              label: 'Heap memory',
              value:
                health?.memoryUsage?.heapUsed != null
                  ? (health.memoryUsage.heapUsed / 1048576).toFixed(1) + ' MB'
                  : undefined,
            },
            ...(latencyLabel ? [{ label: 'DB latency', value: latencyLabel }] : []),
          ]}
        />
        <Card title="Service details">
          <DetailRow label="Database" value={humanize(health?.dbConnection)} />
          {latencyLabel && <DetailRow label="DB latency" value={latencyLabel} />}
          <DetailRow label="Runtime" value={health?.nodeVersion} />
          <DetailRow label="Last received" value={formatDate(query.dataUpdatedAt)} />
        </Card>
      </DataState>
    </Screen>
  );
}
