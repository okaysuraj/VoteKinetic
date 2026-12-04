import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Check, LockKeyhole } from 'lucide-react-native';
import { useElection } from '../../hooks/useElections';
import { Screen } from '../../components/ui/Screen';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { PressableSurface } from '../../components/ui/PressableSurface';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { COLORS, FONTS, TYPE } from '../../theme';

export function BallotScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { election, loading, error, refresh } = useElection(params?.electionId);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  useEffect(() => { if (election?.type === 'RANKED') navigation.replace('RankedChoiceBallot', { electionId: election.id }); }, [election, navigation]);
  const selected = election?.candidates?.find(candidate => candidate.id === selectedId);
  return <Screen title="Make your choice." subtitle={election?.title} onBack={() => goBack(navigation)}>
    {loading ? <EmptyState loading title="Loading your ballot…" /> : error || !election ? <EmptyState title="Ballot unavailable" message={error || 'Couldn’t find this election.'} action="Try again" onAction={() => void refresh()} /> : <>
      <View style={styles.instruction}><Text style={[TYPE.body, { flex: 1 }]}>Choose one candidate.</Text><StatusBadge status="neutral" label="Single choice" showDot={false} /></View>
      {election.candidates.length === 0 && <EmptyState title="No candidates yet" message="Your organization hasn’t added candidates to this election." />}
      <View accessibilityRole="radiogroup" style={{ gap: 12 }}>{election.candidates.map(candidate => {
        const active = selectedId === candidate.id;
        return <PressableSurface key={candidate.id} onPress={() => setSelectedId(candidate.id)} accessibilityRole="radio"
          accessibilityLabel={candidate.name} accessibilityState={{ checked: active }}
          style={[styles.candidate, active && styles.activeCandidate]}>
          {candidate.imageUrl ? <Image source={{ uri: candidate.imageUrl }} style={styles.avatar} />
            : <View style={styles.avatar}><Text style={styles.initial}>{candidate.name.charAt(0)}</Text></View>}
          <View style={{ flex: 1, gap: 5 }}><Text style={TYPE.heading}>{candidate.name}</Text>{!!candidate.bio && <Text style={TYPE.secondary}>{candidate.bio}</Text>}</View>
          <View style={[styles.radio, active && styles.checked]}>{active && <Check size={17} color={COLORS.paper} strokeWidth={3} />}</View>
        </PressableSurface>;
      })}</View>
      <Button size="lg" fullWidth disabled={!selected} onPress={() => selected && navigation.navigate('VoteReview', {
        electionId: election.id, candidateId: selected.id, title: election.title, publicKey: election.publicKey, candidate: selected,
      })}>Review selection</Button>
      <View style={styles.privacy}><LockKeyhole size={15} color={COLORS.inkSecondary} /><Text style={[TYPE.caption, { flex: 1 }]}>Your vote is submitted only after you confirm it on the next screen.</Text></View>
    </>}
  </Screen>;
}
const styles = StyleSheet.create({
  instruction: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, alignItems: 'center' },
  candidate: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18, backgroundColor: COLORS.paper, borderRadius: 20, borderWidth: 2, borderColor: 'transparent', borderCurve: 'continuous', minHeight: 92 },
  activeCandidate: { backgroundColor: COLORS.blueTint, borderColor: COLORS.civicBlue },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E6ECF3', alignItems: 'center', justifyContent: 'center' },
  initial: { ...FONTS.sansSemiBold, fontSize: 22, color: COLORS.civicBlue },
  radio: { width: 26, height: 26, borderRadius: 13, borderWidth: 1.5, borderColor: COLORS.wireSubtle, alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: COLORS.civicBlue, borderColor: COLORS.civicBlue },
  privacy: { flexDirection: 'row', gap: 8, alignItems: 'center', paddingHorizontal: 4 },
});
