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
import { BORDER, COLORS, FONTS, RADIUS, SHADOW, TYPE } from '../../theme';

export function BallotScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { election, loading, error, refresh } = useElection(params?.electionId);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const isMultiChoice = election?.type === 'MULTI_CHOICE';

  useEffect(() => {
    if (election?.type === 'RANKED') navigation.replace('RankedChoiceBallot', { electionId: election.id });
  }, [election, navigation]);

  const toggleCandidate = (candidateId: string) => {
    if (isMultiChoice) {
      setSelectedIds(prev =>
        prev.includes(candidateId) ? prev.filter(id => id !== candidateId) : [...prev, candidateId],
      );
    } else {
      setSelectedIds([candidateId]);
    }
  };

  const selectedCandidates = (election?.candidates || []).filter(candidate =>
    selectedIds.includes(candidate.id),
  );
  const selectedSingle = selectedCandidates[0];

  return (
    <Screen title="Make your choice." subtitle={election?.title} onBack={() => goBack(navigation)}>
      {loading ? (
        <EmptyState loading title="Loading your ballot…" />
      ) : error || !election ? (
        <EmptyState
          title="Ballot unavailable"
          message={error || 'Couldn’t find this election.'}
          action="Try again"
          onAction={() => void refresh()}
        />
      ) : (
        <>
          <View style={styles.instruction}>
            <Text style={[TYPE.body, { flex: 1 }]}>
              {isMultiChoice
                ? `Choose one or more candidates${selectedCandidates.length ? ` (${selectedCandidates.length} selected)` : ''}.`
                : 'Choose one candidate.'}
            </Text>
            <StatusBadge
              status="neutral"
              label={isMultiChoice ? 'Multi-choice' : 'Single choice'}
              showDot={false}
            />
          </View>
          {election.candidates.length === 0 && (
            <EmptyState
              title="No candidates yet"
              message="Your organization hasn’t added candidates to this election."
            />
          )}
          <View accessibilityRole={isMultiChoice ? 'none' : 'radiogroup'} style={{ gap: 12 }}>
            {election.candidates.map(candidate => {
              const active = selectedIds.includes(candidate.id);
              return (
                <PressableSurface
                  key={candidate.id}
                  onPress={() => toggleCandidate(candidate.id)}
                  accessibilityRole={isMultiChoice ? 'checkbox' : 'radio'}
                  accessibilityLabel={candidate.name}
                  accessibilityState={{ checked: active }}
                  style={[styles.candidate, active && styles.activeCandidate]}
                >
                  {candidate.imageUrl ? (
                    <Image source={{ uri: candidate.imageUrl }} style={styles.avatar} />
                  ) : (
                    <View style={[styles.avatar, active && { backgroundColor: COLORS.ink }]}>
                      <Text style={[styles.initial, active && { color: COLORS.paper }]}>
                        {candidate.name.charAt(0)}
                      </Text>
                    </View>
                  )}
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={TYPE.heading}>{candidate.name}</Text>
                    {!!candidate.bio && <Text style={TYPE.secondary}>{candidate.bio}</Text>}
                  </View>
                  <View style={[styles.radio, active && styles.checked]}>
                    {active && <Check size={16} color={COLORS.paper} strokeWidth={3} />}
                  </View>
                </PressableSurface>
              );
            })}
          </View>
          <Button
            size="lg"
            variant="civic"
            fullWidth
            disabled={selectedCandidates.length === 0}
            onPress={() => {
              if (isMultiChoice) {
                navigation.navigate('VoteReview', {
                  electionId: election.id,
                  title: election.title,
                  publicKey: election.publicKey,
                  candidates: selectedCandidates,
                  electionType: 'MULTI_CHOICE',
                });
              } else if (selectedSingle) {
                navigation.navigate('VoteReview', {
                  electionId: election.id,
                  candidateId: selectedSingle.id,
                  title: election.title,
                  publicKey: election.publicKey,
                  candidate: selectedSingle,
                  electionType: 'SINGLE_CHOICE',
                });
              }
            }}
          >
            {isMultiChoice && selectedCandidates.length > 1
              ? `Review ${selectedCandidates.length} selections`
              : 'Review selection'}
          </Button>
          <View style={styles.privacy}>
            <LockKeyhole size={15} color={COLORS.inkSecondary} />
            <Text style={[TYPE.caption, { flex: 1 }]}>
              Your vote is submitted only after you confirm it on the next screen.
            </Text>
          </View>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  instruction: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, alignItems: 'center' },
  candidate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    backgroundColor: COLORS.paper,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    minHeight: 88,
    ...SHADOW.sm,
  },
  activeCandidate: {
    backgroundColor: COLORS.blueTint,
    borderColor: COLORS.civicBlue,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.small,
    backgroundColor: COLORS.blueTint,
    borderWidth: BORDER.thin,
    borderColor: COLORS.wire,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: { ...FONTS.displayBold, fontSize: 20, color: COLORS.civicBlue },
  radio: {
    width: 26,
    height: 26,
    borderRadius: RADIUS.small,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    backgroundColor: COLORS.paper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: { backgroundColor: COLORS.civicBlue, borderColor: COLORS.ink },
  privacy: { flexDirection: 'row', gap: 8, alignItems: 'center', paddingHorizontal: 4 },
});
