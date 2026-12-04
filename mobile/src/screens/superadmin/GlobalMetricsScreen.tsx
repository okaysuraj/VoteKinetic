import { goBack } from '../../navigation/helpers';
import { RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { DataState, StatGrid, DetailRow } from '../../components/ui/Details';
import { formatDate, humanize } from '../../utils/format';
import { COLORS } from '../../theme';

export function GlobalMetricsScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const query = useQuery({ queryKey: ['global-metrics', user?.uid], queryFn: () => adminApi.getMetrics(user!), enabled: !!user });
  const metrics = query.data;
  return <Screen title="Your platform, by the numbers." subtitle="A current snapshot of activity and reach." onBack={() => goBack(navigation)}
    refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={() => void query.refetch()} tintColor={COLORS.civicBlue} />}>
    <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
      <StatGrid items={[{ label: 'Organizations', value: metrics?.totalOrganizations }, { label: 'Elections', value: metrics?.totalElections }, { label: 'Members', value: metrics?.totalUsers }, { label: 'Registered voters', value: metrics?.totalVoters }, { label: 'Votes recorded', value: metrics?.totalVotes }, { label: 'Open elections', value: metrics?.activeElections }]} />
      <Card title="Snapshot"><DetailRow label="System status" value={humanize(metrics?.systemHealth)} /><DetailRow label="Last received" value={formatDate(query.dataUpdatedAt)} /></Card>
      <Button variant="secondary" onPress={() => navigation.navigate('PlatformSystemHealth')}>View system health</Button>
    </DataState>
  </Screen>;
}
