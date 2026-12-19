import { useState } from 'react';
import { RefreshControl, StyleSheet, Text, View } from 'react-native';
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
import { BORDER, COLORS, FONTS, TYPE } from '../theme';
import { formatDate } from '../utils/format';

interface TurnoutData {
  title: string;
  status: string;
  totalVotes: number;
  totalEligible: number;
  turnoutPercentage: number;
  timeSeries?: { time: string; count: number }[];
}

function formatHourLabel(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function TurnoutReport({ live = false }: { live?: boolean }) {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const [id, setId] = useState(params?.electionId);
  const query = useQuery<TurnoutData>({
    queryKey: ['turnout', live, id, user?.uid],
    enabled: !!user && !!id,
    refetchInterval: live ? 30000 : false,
    queryFn: async () => {
      if (!live) return adminApi.getTurnoutAnalytics(user!, id);
      const { election } = await electionApi.getById(user!, id);
      const totalVotes = election._count?.votes || 0;
      const totalEligible = election._count?.eligibility || 0;
      return {
        title: election.title,
        status: election.status,
        totalVotes,
        totalEligible,
        turnoutPercentage: totalEligible ? (totalVotes / totalEligible) * 100 : 0,
      };
    },
  });
  const data = query.data;
  const percentage = Math.max(0, Math.min(100, data?.turnoutPercentage || 0));
  const timeSeries = data?.timeSeries || [];
  const maxHourlyCount = timeSeries.reduce((max, point) => Math.max(max, point.count), 0);

  return (
    <Screen
      title={live ? 'Every voice adds up.' : 'Participation, at a glance.'}
      subtitle={data?.title || 'Choose an election to view participation.'}
      onBack={() => navigation.goBack()}
      refreshControl={
        <RefreshControl refreshing={query.isRefetching} onRefresh={() => void query.refetch()} tintColor={COLORS.civicBlue} />
      }
    >
      {!id ? (
        <ScopePicker kind="election" onSelect={setId} />
      ) : (
        <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
          <Card title="Voter turnout">
            <Text style={[TYPE.largeTitle, { fontSize: 48, lineHeight: 54, color: COLORS.civicBlue }]}>
              {percentage.toFixed(1)}%
            </Text>
            <Text style={[TYPE.secondary, { marginVertical: 12 }]}>of eligible voters have cast a ballot</Text>
            <View
              accessibilityRole="progressbar"
              accessibilityLabel="Voter turnout"
              accessibilityValue={{ min: 0, max: 100, now: percentage }}
              style={styles.track}
            >
              <View style={[styles.fill, { width: `${percentage}%` }]} />
            </View>
          </Card>
          <StatGrid
            items={[
              { label: 'Votes recorded', value: data?.totalVotes },
              { label: 'Eligible voters', value: data?.totalEligible },
            ]}
          />
          {timeSeries.length > 0 && (
            <Card title="Hourly submission breakdown">
              <View style={{ gap: 12 }}>
                {timeSeries.map(point => {
                  const widthPct = maxHourlyCount > 0 ? Math.max(4, (point.count / maxHourlyCount) * 100) : 0;
                  return (
                    <View key={point.time} style={{ gap: 6 }}>
                      <View style={styles.seriesHeader}>
                        <Text style={[TYPE.caption, { color: COLORS.inkSecondary }]}>
                          {formatHourLabel(point.time)}
                        </Text>
                        <Text style={styles.seriesCount}>
                          {point.count} {point.count === 1 ? 'VOTE' : 'VOTES'}
                        </Text>
                      </View>
                      <View style={styles.seriesTrack}>
                        <View style={[styles.seriesFill, { width: `${widthPct}%` }]} />
                      </View>
                    </View>
                  );
                })}
              </View>
            </Card>
          )}
          <Notice title={live ? 'Updates every 30 seconds' : 'Current snapshot'}>
            Last received {formatDate(query.dataUpdatedAt)}. Turnout counts participation, and does not reveal anyone’s selection.
          </Notice>
          <Button variant="secondary" onPress={() => setId(undefined)}>
            Choose another election
          </Button>
        </DataState>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 14,
    backgroundColor: COLORS.canvas,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
  },
  fill: {
    height: '100%',
    backgroundColor: COLORS.civicBlue,
  },
  seriesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  seriesCount: {
    ...FONTS.monoBold,
    fontSize: 11,
    color: COLORS.ink,
    letterSpacing: 0.4,
  },
  seriesTrack: {
    height: 16,
    backgroundColor: COLORS.canvas,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
  },
  seriesFill: {
    height: '100%',
    backgroundColor: COLORS.ink,
  },
});
