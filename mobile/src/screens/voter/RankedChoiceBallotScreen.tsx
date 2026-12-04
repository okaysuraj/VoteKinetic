import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowDown, ArrowUp, LockKeyhole } from 'lucide-react-native';
import JSEncrypt from 'jsencrypt';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { voteApi } from '../../api/elections';
import { OfflineSyncService } from '../../services/offlineSync';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { PressableSurface } from '../../components/ui/PressableSurface';
import { COLORS, TYPE } from '../../theme';

export function RankedChoiceBallotScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const { election, loading, error, refresh } = useElection(params?.electionId);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  useEffect(() => { if (election) setCandidates(election.candidates || []); }, [election]);
  const move = (index: number, direction: number) => {
    const target = index + direction;
    if (target < 0 || target >= candidates.length) return;
    setCandidates(previous => {
      const next = [...previous];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };
  const submit = async () => {
    if (submitting || !election || candidates.length < 2) return;
    setSubmitting(true);
    try {
      if (!election.publicKey) throw new Error('The election encryption key is unavailable. Your ballot has not been submitted.');
      const encryptor = new JSEncrypt();
      encryptor.setPublicKey(election.publicKey);
      const encryptedPayload = encryptor.encrypt(JSON.stringify({ rankings: candidates.map(candidate => candidate.id) }));
      if (!encryptedPayload) throw new Error('Your ballot could not be encrypted. Please try again.');
      const token = await voteApi.requestToken(user!, election.id);
      const result = await OfflineSyncService.queueOrSendVote(election.id, encryptedPayload, token.token);
      if (result.status === 'queued') {
        Alert.alert('Saved for submission', 'Your encrypted ballot will be submitted when your connection returns.');
        navigation.navigate('VoterDashboard');
      } else {
        navigation.navigate('VoteReceipt', { electionId: election.id, title: election.title, receiptHash: result.receipt });
      }
    } catch (err: any) {
      Alert.alert('Couldn’t submit your vote', err?.message || 'Please check your connection and try again.');
    } finally { setSubmitting(false); }
  };
  return <Screen title={reviewing ? 'Review your rankings.' : 'Rank your choices.'} subtitle={election?.title}
    onBack={submitting ? undefined : () => reviewing ? setReviewing(false) : goBack(navigation)}>
    {loading ? <EmptyState loading title="Loading your ballot…" /> : error || !election ? <EmptyState title="Ballot unavailable" message={error || 'Couldn’t find this election.'} action="Try again" onAction={() => void refresh()} /> : <>
      <Text style={TYPE.body}>{reviewing ? 'Check the order below before casting your vote.' : 'Put your first choice at the top. Use the arrows to move candidates up or down.'}</Text>
      <View style={{ gap: 12 }}>{candidates.map((candidate, index) => <View key={candidate.id} style={styles.candidate}>
        <View style={styles.rank}><Text style={[TYPE.heading, { color: COLORS.civicBlue }]}>{index + 1}</Text></View>
        <View style={{ flex: 1, gap: 4 }}><Text style={TYPE.heading}>{candidate.name}</Text><Text style={TYPE.caption}>{index === 0 ? 'First choice' : 'Choice ' + (index + 1)}</Text></View>
        {!reviewing && <View style={{ gap: 4 }}>
          <PressableSurface onPress={() => move(index, -1)} disabled={index === 0} accessibilityLabel={'Move ' + candidate.name + ' up'} style={styles.arrow}><ArrowUp size={19} color={COLORS.civicBlue} /></PressableSurface>
          <PressableSurface onPress={() => move(index, 1)} disabled={index === candidates.length - 1} accessibilityLabel={'Move ' + candidate.name + ' down'} style={styles.arrow}><ArrowDown size={19} color={COLORS.civicBlue} /></PressableSurface>
        </View>}
      </View>)}</View>
      {candidates.length < 2 && <EmptyState title="This ballot isn’t ready" message="Ranked voting requires at least two candidates." />}
      {reviewing && <Card><Text style={TYPE.heading}>Your vote is final.</Text><Text style={[TYPE.secondary, { marginTop: 8 }]}>Once submitted, your rankings cannot be changed.</Text></Card>}
      <Button size="lg" fullWidth disabled={candidates.length < 2} loading={submitting} onPress={() => reviewing ? void submit() : setReviewing(true)}>
        {reviewing ? 'Confirm & cast vote' : 'Review rankings'}
      </Button>
      {reviewing && <Button variant="ghost" disabled={submitting} onPress={() => setReviewing(false)}>Change rankings</Button>}
      <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 4 }}><LockKeyhole size={16} color={COLORS.inkSecondary} />
        <Text style={[TYPE.caption, { flex: 1 }]}>Your rankings are encrypted before submission.</Text></View>
    </>}
  </Screen>;
}
const styles = StyleSheet.create({
  candidate: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 20, backgroundColor: COLORS.paper },
  rank: { width: 42, height: 42, borderRadius: 14, backgroundColor: COLORS.blueTint, alignItems: 'center', justifyContent: 'center' },
  arrow: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.canvas, borderRadius: 12 },
});
