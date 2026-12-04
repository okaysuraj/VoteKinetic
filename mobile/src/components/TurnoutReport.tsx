import { useState } from 'react';
import { RefreshControl, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { adminApi } from '../api/admin';
import { electionApi } from '../api/elections';
import { Screen } from './ui/Screen';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { DataState, StatGrid, Notice } from './ui/Details';
import { ScopePicker } from './ScopePicker';
import { COLORS, TYPE } from '../theme';
import { formatDate } from '../utils/format';

export function TurnoutReport({ live = false }: { live?: boolean }) {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const [id, setId] = useState(params?.electionId);
  const query = useQuery({
    queryKey: ['turnout', live, id, user?.uid], enabled: !!user && !!id, refetchInterval: live ? 30000 : false,
    queryFn: async () => {
      if (!live) return adminApi.getTurnoutAnalytics(user!, id);
      const { election } = await electionApi.getById(user!, id);
      const totalVotes = election._count?.votes || 0;
      const totalEligible = election._count?.eligibility || 0;
      return { title: election.title, status: election.status, totalVotes, totalEligible, turnoutPercentage: totalEligible ? totalVotes / totalEligible * 100 : 0 };
    },
  });
  const data = query.data;
  const percentage = Math.max(0, Math.min(100, data?.turnoutPercentage || 0));
  return <Screen title={live ? 'Every voice adds up.' : 'Participation, at a glance.'} subtitle={data?.title || 'Choose an election to view participation.'} onBack={() => navigation.goBack()}
    refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={() => void query.refetch()} tintColor={COLORS.civicBlue} />}>
    {!id ? <ScopePicker kind="election" onSelect={setId} /> : <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
      <Card title="Voter turnout"><Text style={[TYPE.largeTitle, { fontSize: 52, lineHeight: 60, color: COLORS.civicBlue }]}>{percentage.toFixed(1)}%</Text>
        <Text style={[TYPE.secondary, { marginVertical: 12 }]}>of eligible voters have cast a ballot</Text>
        <View accessibilityRole="progressbar" accessibilityLabel="Voter turnout" accessibilityValue={{ min: 0, max: 100, now: percentage }} style={{ height: 10, borderRadius: 5, backgroundColor: COLORS.canvas }}>
          <View style={{ height: 10, borderRadius: 5, width: `${percentage}%`, backgroundColor: COLORS.civicBlue }} />
        </View>
      </Card>
      <StatGrid items={[{ label: 'Votes recorded', value: data?.totalVotes }, { label: 'Eligible voters', value: data?.totalEligible }]} />
      <Notice title={live ? 'Updates every 30 seconds' : 'Current snapshot'}>Last received {formatDate(query.dataUpdatedAt)}. Turnout counts participation, and does not reveal anyone’s selection.</Notice>
      <Button variant="secondary" onPress={() => setId(undefined)}>Choose another election</Button>
    </DataState>}
  </Screen>;
}
