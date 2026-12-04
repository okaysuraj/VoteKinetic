import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { tallyApi } from '../../api/elections';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { DataState, StatGrid, Notice } from '../../components/ui/Details';
import { ScopePicker } from '../../components/ScopePicker';
import { COLORS, TYPE, navigationRole } from '../../theme';

export function ElectionResultsOverviewScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user, role } = useAuth();
  const [id, setId] = useState(params?.electionId);
  const detail = useElection(id);
  const allowed = navigationRole(role) === 'admin' || role === 'SUPER_ADMIN';
  const closed = detail.election?.status === 'CLOSED';
  const query = useQuery({ queryKey: ['election-results', id, user?.uid], queryFn: () => tallyApi.computeTally(user!, id), enabled: !!user && !!id && allowed && closed });
  const data = (detail.election?.candidates || []).map(candidate => ({ ...candidate, votes: query.data?.tally?.[candidate.id] || 0 })).sort((a, b) => b.votes - a.votes);
  return <Screen title="Election results" subtitle={detail.election?.title || 'Choose an election to review its results.'} onBack={() => goBack(navigation)}>
    {!id ? <ScopePicker kind="election" onSelect={setId} /> : <DataState loading={detail.loading} error={detail.error} onRetry={() => void detail.refresh()}>
      {!closed ? <Notice title="The tally isn’t ready">Final results can be calculated after the election has been closed by an administrator.</Notice>
        : !allowed ? <Notice title="Ask your election administrator">Tally reports are currently available to election administrators. Your organization can share the published results with you.</Notice>
        : <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
          <StatGrid items={[{ label: 'Total ballots', value: query.data?.totalVotes }, { label: 'Valid votes', value: query.data?.validVotes }]} />
          {data.map(candidate => {
            const percentage = query.data?.validVotes ? candidate.votes / query.data.validVotes * 100 : 0;
            return <Card key={candidate.id} title={candidate.name}><View style={{ flexDirection: 'row', gap: 12, justifyContent: 'space-between', marginBottom: 12 }}>
              <Text style={TYPE.body}>{candidate.votes} votes</Text><Text style={[TYPE.body, { fontWeight: '600', color: COLORS.civicBlue }]}>{percentage.toFixed(1)}%</Text></View>
              <View accessibilityLabel={candidate.name + ': ' + percentage.toFixed(1) + ' percent'} style={{ height: 8, borderRadius: 4, backgroundColor: COLORS.canvas }}>
                <View style={{ height: 8, borderRadius: 4, backgroundColor: COLORS.civicBlue, width: Math.min(100, percentage) + '%' as `${number}%` }} /></View>
            </Card>;
          })}
          <Button onPress={() => navigation.navigate('ResultExport', { electionId: id })}>Export results</Button>
        </DataState>}
      <Button variant="secondary" onPress={() => navigation.navigate('ResultVerificationInfo', { electionId: id })}>About results & receipts</Button>
    </DataState>}
  </Screen>;
}
