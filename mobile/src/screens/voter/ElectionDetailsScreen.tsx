import { goBack } from '../../navigation/helpers';
import { Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { CalendarDays, LockKeyhole, UserRound } from 'lucide-react-native';
import { useElection } from '../../hooks/useElections';
import { electionDate, electionPhase } from '../../components/ElectionCard';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { ListRow } from '../../components/ui/ListRow';
import { EmptyState } from '../../components/ui/EmptyState';
import { COLORS, TYPE } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { navigationRole } from '../../theme';

export function ElectionDetailsScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { role } = useAuth();
  const canManage = navigationRole(role) === 'admin' || role === 'SUPER_ADMIN';
  const { election, isEligible, hasVoted, loading, error, refresh } = useElection(params?.electionId);
  const phase = election ? electionPhase(election) : 'upcoming';
  const status = phase === 'active' ? 'Voting open' : phase === 'past' ? 'Closed' : phase === 'paused' ? 'Voting paused' : 'Upcoming';
  const vote = () => navigation.navigate(election?.type === 'RANKED' ? 'RankedChoiceBallot' : 'Ballot', { electionId: election?.id });
  return <Screen title={election?.title || 'Election details'} subtitle={election?.organization?.name} onBack={() => goBack(navigation)}>
    {loading ? <EmptyState loading title="Loading election…" /> : error || !election ? <EmptyState title="Election unavailable" message={error || 'This election could not be found.'} action="Try again" onAction={() => void refresh()} /> : <>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <StatusBadge status={phase === 'active' ? 'live' : phase === 'past' ? 'closed' : 'pending'} label={status} />
        <StatusBadge status="neutral" showDot={false} label={election.type === 'RANKED' ? 'Ranked choice' : election.type === 'MULTI_CHOICE' ? 'Multi-choice' : 'Single choice'} />
        {hasVoted && <StatusBadge status="verified" label="Vote submitted" />}
      </View>
      {!!election.description && <Text style={TYPE.body}>{election.description}</Text>}
      <Card title="At a glance">
        <ListRow title="Voting opens" subtitle={`${electionDate(election.startDate)} at ${new Date(election.startDate).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`} icon={<CalendarDays size={20} color={COLORS.civicBlue} />} />
        <ListRow title="Voting closes" subtitle={`${electionDate(election.endDate)} at ${new Date(election.endDate).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`} icon={<CalendarDays size={20} color={COLORS.civicBlue} />} last />
      </Card>
      <Card title={`Candidates (${election.candidates?.length || 0})`}>
        {election.candidates?.length ? election.candidates.map((candidate, index) => <ListRow key={candidate.id} title={candidate.name} subtitle={candidate.bio}
          icon={<UserRound size={20} color={COLORS.civicBlue} />} last={index === election.candidates.length - 1} />) : <Text style={TYPE.secondary}>Candidates will appear here when they’re added.</Text>}
      </Card>
      <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 4 }}><LockKeyhole size={19} color={COLORS.civicBlue} /><Text style={[TYPE.secondary, { flex: 1 }]}>Review your choice before submitting. Once cast, your vote cannot be changed.</Text></View>
      {hasVoted ? <Card><Text style={TYPE.heading}>You’ve taken part.</Text><Text style={[TYPE.secondary, { marginTop: 6 }]}>Your vote has already been submitted for this election.</Text></Card>
        : phase === 'active' ? <><Button size="lg" disabled={!isEligible || !election.candidates?.length} onPress={vote}>View ballot</Button>
          {!isEligible && <Text style={TYPE.caption}>Your account isn’t on this election’s voter list. Contact your organization if this seems incorrect.</Text>}</>
        : phase === 'upcoming' ? <Button variant="secondary" onPress={() => navigation.navigate('ElectionCountdown', { electionId: election.id })}>View schedule</Button>
        : phase === 'past' ? <Button variant="secondary" onPress={() => navigation.navigate('ElectionResultsOverview', { electionId: election.id })}>View results</Button>
        : <Text style={TYPE.secondary}>{phase === 'paused' ? 'Voting is temporarily paused. Check back for updates.' : 'This election hasn’t been published yet.'}</Text>}
      <Button variant="secondary" onPress={() => navigation.navigate('EligibilityStatus', { electionId: election.id })}>Check voter eligibility</Button>
      <Button variant="secondary" onPress={() => navigation.navigate('LiveTurnout', { electionId: election.id })}>View participation</Button>
      {canManage && <>
        <Button variant="secondary" onPress={() => navigation.navigate('EditElection', { electionId: election.id })}>Edit election</Button>
        <Button variant="secondary" onPress={() => navigation.navigate('CandidateList', { electionId: election.id })}>Manage candidates</Button>
        <Button variant="ghost" onPress={() => navigation.navigate('ElectionStatusHistory', { electionId: election.id })}>Election history</Button>
      </>}
    </>}
  </Screen>;
}
