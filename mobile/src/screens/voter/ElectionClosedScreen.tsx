import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LockKeyhole } from 'lucide-react-native';
import { useElection } from '../../hooks/useElections';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { DataState, DetailRow } from '../../components/ui/Details';
import { ScopePicker } from '../../components/ScopePicker';
import { formatDate, humanize } from '../../utils/format';
import { COLORS } from '../../theme';

export function ElectionClosedScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const [id, setId] = useState(params?.electionId);
  const query = useElection(id);
  return <Screen title="This voting window has ended." subtitle={query.election?.title} onBack={() => goBack(navigation)}>
    {!id ? <ScopePicker kind="election" onSelect={setId} /> : <DataState loading={query.loading} error={query.error} onRetry={() => void query.refresh()}>
      <StatusHero icon={<LockKeyhole size={38} color={COLORS.civicBlue} />} title="Thank you for taking part." message="New ballots can no longer be submitted after the voting window closes. Results may become available after your organization completes its tally." />
      <Card><DetailRow label="Closed" value={formatDate(query.election?.endDate)} /><DetailRow label="Election status" value={humanize(query.election?.status)} /></Card>
      <Button onPress={() => navigation.navigate('ElectionResultsOverview', { electionId: id })}>View results</Button>
      <Button variant="secondary" onPress={() => navigation.navigate('ElectionsList')}>Browse other elections</Button>
    </DataState>}
  </Screen>;
}
