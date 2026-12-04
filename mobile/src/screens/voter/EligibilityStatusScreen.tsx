import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ShieldCheck, CircleAlert } from 'lucide-react-native';
import { useElection } from '../../hooks/useElections';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { DataState } from '../../components/ui/Details';
import { Button } from '../../components/ui/Button';
import { ScopePicker } from '../../components/ScopePicker';
import { COLORS } from '../../theme';

export function EligibilityStatusScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const [id, setId] = useState(params?.electionId);
  const query = useElection(id);
  const allowed = query.isEligible;
  return <Screen title="Can you take part?" subtitle={query.election?.title || 'Eligibility is checked for each election.'} onBack={() => goBack(navigation)}>
    {!id ? <ScopePicker kind="election" onSelect={setId} /> : <DataState loading={query.loading} error={query.error} onRetry={() => void query.refresh()}>
      <StatusHero tone={allowed ? 'success' : 'warning'} icon={allowed ? <ShieldCheck size={38} color={COLORS.civicGreen} /> : <CircleAlert size={38} color={COLORS.civicAmber} />}
        title={query.hasVoted ? 'Your vote has been submitted.' : allowed ? 'You’re on the list.' : 'You’re not on this voter list.'}
        message={query.hasVoted ? 'You’ve already taken part in this election.' : allowed ? 'Your account is eligible for this election. Check the schedule before voting.' : 'Contact your election administrator if you believe you should have access.'} />
      <Button onPress={() => navigation.navigate('ElectionDetails', { electionId: id })}>View election</Button>
    </DataState>}
  </Screen>;
}
