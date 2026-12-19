import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Award, RefreshCw } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { tallyApi } from '../../api/elections';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DataState, StatGrid, Notice } from '../../components/ui/Details';
import { ScopePicker } from '../../components/ScopePicker';
import { BORDER, COLORS, TYPE, navigationRole } from '../../theme';

export function ElectionResultsOverviewScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user, role } = useAuth();
  const queryClient = useQueryClient();
  const [id, setId] = useState(params?.electionId);
  const [recomputing, setRecomputing] = useState(false);
  const [recomputeError, setRecomputeError] = useState('');

  const detail = useElection(id);
  const isAdmin = navigationRole(role) === 'admin' || role === 'SUPER_ADMIN';
  const closed = detail.election?.status === 'CLOSED' || detail.election?.status === 'ARCHIVED';

  const query = useQuery({
    queryKey: ['election-results-public', id, user?.uid],
    queryFn: () => tallyApi.getPublicResults(user!, id),
    enabled: !!user && !!id && closed,
  });

  const recompute = async () => {
    if (!user || !id || recomputing) return;
    setRecomputing(true);
    setRecomputeError('');
    try {
      await tallyApi.computeTally(user, id);
      await queryClient.invalidateQueries({ queryKey: ['election-results-public', id] });
    } catch (err: any) {
      setRecomputeError(err?.message || 'Couldn’t recalculate the official tally.');
    } finally {
      setRecomputing(false);
    }
  };

  const results = query.data;
  const candidates = results?.candidates?.length
    ? [...results.candidates].sort((a, b) => b.votes - a.votes)
    : (detail.election?.candidates || [])
        .map(candidate => {
          const votes = results?.tally?.[candidate.id] || 0;
          const percentage = results?.validVotes ? (votes / results.validVotes) * 100 : 0;
          return { id: candidate.id, name: candidate.name, bio: candidate.bio, votes, percentage };
        })
        .sort((a, b) => b.votes - a.votes);

  return (
    <Screen
      title="Election results"
      subtitle={detail.election?.title || 'Choose an election to review its results.'}
      onBack={() => goBack(navigation)}
    >
      {!id ? (
        <ScopePicker kind="election" onSelect={setId} />
      ) : (
        <DataState loading={detail.loading} error={detail.error} onRetry={() => void detail.refresh()}>
          {!closed ? (
            <Notice title="The tally isn’t ready">
              Final results are published after the election has been closed by an administrator.
            </Notice>
          ) : (
            <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
              <StatGrid
                items={[
                  { label: 'Total ballots', value: results?.totalVotes },
                  { label: 'Valid votes', value: results?.validVotes },
                ]}
              />
              {!!recomputeError && <Notice tone="error">{recomputeError}</Notice>}
              {candidates.map(candidate => {
                const percentage = Number.isFinite(candidate.percentage) ? candidate.percentage : 0;
                const isWinner = !!results?.winnerId && results.winnerId === candidate.id;
                return (
                  <Card
                    key={candidate.id}
                    title={candidate.name}
                    headerRight={
                      isWinner ? (
                        <StatusBadge
                          status="verified"
                          label="Winner"
                          style={{ borderColor: COLORS.ink }}
                        />
                      ) : undefined
                    }
                  >
                    <View style={styles.row}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        {isWinner && <Award size={16} color={COLORS.civicGreen} />}
                        <Text style={TYPE.body}>{candidate.votes} votes</Text>
                      </View>
                      <Text style={[TYPE.heading, { color: COLORS.civicBlue }]}>
                        {percentage.toFixed(1)}%
                      </Text>
                    </View>
                    <View
                      accessibilityLabel={`${candidate.name}: ${percentage.toFixed(1)} percent`}
                      style={styles.track}
                    >
                      <View
                        style={[
                          styles.fill,
                          {
                            backgroundColor: isWinner ? COLORS.civicGreenBright : COLORS.civicBlue,
                            width: `${Math.min(100, Math.max(0, percentage))}%`,
                          },
                        ]}
                      />
                    </View>
                  </Card>
                );
              })}
              {isAdmin && (
                <>
                  <Button
                    variant="secondary"
                    loading={recomputing}
                    iconLeft={<RefreshCw size={16} color={COLORS.ink} />}
                    onPress={() => void recompute()}
                  >
                    Recalculate official tally
                  </Button>
                  <Button onPress={() => navigation.navigate('ResultExport', { electionId: id })}>
                    Export results
                  </Button>
                </>
              )}
            </DataState>
          )}
          <Button
            variant="secondary"
            onPress={() => navigation.navigate('ResultVerificationInfo', { electionId: id })}
          >
            About results & receipts
          </Button>
        </DataState>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  track: {
    height: 12,
    backgroundColor: COLORS.canvas,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
  },
  fill: { height: '100%' },
});
