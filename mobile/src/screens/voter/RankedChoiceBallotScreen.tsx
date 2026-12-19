import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowDown, ArrowUp, LockKeyhole } from 'lucide-react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import JSEncrypt from 'jsencrypt';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { voteApi } from '../../api/elections';
import { OfflineSyncService } from '../../services/offlineSync';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { Notice } from '../../components/ui/Details';
import { PressableSurface } from '../../components/ui/PressableSurface';
import { BORDER, COLORS, RADIUS, SHADOW, TYPE } from '../../theme';

export function RankedChoiceBallotScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const { election, loading, error, refresh } = useElection(params?.electionId);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [queuedOffline, setQueuedOffline] = useState(false);
  useEffect(() => {
    if (election) setCandidates(election.candidates || []);
  }, [election]);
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
    setSubmitError('');
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      if (hasHardware && isEnrolled) {
        const authResult = await LocalAuthentication.authenticateAsync({
          promptMessage: 'Authenticate to cast vote securely',
        });
        if (!authResult.success) {
          setSubmitting(false);
          setSubmitError('Authentication failed. You must authenticate to cast a vote.');
          return;
        }
      }

      if (!election.publicKey) {
        throw new Error('The election encryption key is unavailable. Your ballot has not been submitted.');
      }
      const encryptor = new JSEncrypt();
      encryptor.setPublicKey(election.publicKey);
      const encryptedPayload = encryptor.encrypt(
        JSON.stringify({ rankings: candidates.map(candidate => candidate.id) }),
      );
      if (!encryptedPayload) throw new Error('Your ballot could not be encrypted. Please try again.');
      const token = await voteApi.requestToken(user!, election.id);
      const result = await OfflineSyncService.queueOrSendVote(election.id, encryptedPayload, token.token);
      if (result.status === 'queued') {
        setQueuedOffline(true);
      } else {
        navigation.navigate('VoteReceipt', {
          electionId: election.id,
          title: election.title,
          receiptHash: result.receipt,
        });
      }
    } catch (err: any) {
      setSubmitError(err?.message || 'Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <Screen
      title={reviewing ? 'Review your rankings.' : 'Rank your choices.'}
      subtitle={election?.title}
      onBack={submitting ? undefined : () => (reviewing ? setReviewing(false) : goBack(navigation))}
    >
      {loading ? (
        <EmptyState loading title="Loading your ballot…" />
      ) : error || !election ? (
        <EmptyState
          title="Ballot unavailable"
          message={error || 'Couldn’t find this election.'}
          action="Try again"
          onAction={() => void refresh()}
        />
      ) : queuedOffline ? (
        <>
          <Notice tone="info" title="Saved for submission">
            Your encrypted ballot will be submitted when your connection returns.
          </Notice>
          <Button size="lg" variant="civic" fullWidth onPress={() => navigation.navigate('VoterDashboard')}>
            Back to dashboard
          </Button>
          <Button variant="secondary" onPress={() => navigation.navigate('SyncStatus')}>
            View offline ballot queue
          </Button>
        </>
      ) : (
        <>
          <Text style={TYPE.body}>
            {reviewing
              ? 'Check the order below before casting your vote.'
              : 'Put your first choice at the top. Use the arrows to move candidates up or down.'}
          </Text>
          <View style={{ gap: 12 }}>
            {candidates.map((candidate, index) => (
              <View key={candidate.id} style={styles.candidate}>
                <View style={[styles.rank, index === 0 && { backgroundColor: COLORS.ink }]}>
                  <Text style={[TYPE.heading, { color: index === 0 ? COLORS.paper : COLORS.civicBlue }]}>
                    {index + 1}
                  </Text>
                </View>
                <View style={{ flex: 1, gap: 3 }}>
                  <Text style={TYPE.heading}>{candidate.name}</Text>
                  <Text style={TYPE.caption}>{index === 0 ? 'First choice' : 'Choice ' + (index + 1)}</Text>
                </View>
                {!reviewing && (
                  <View style={{ gap: 6 }}>
                    <PressableSurface
                      onPress={() => move(index, -1)}
                      pressOffset={1}
                      disabled={index === 0}
                      accessibilityLabel={'Move ' + candidate.name + ' up'}
                      style={styles.arrow}
                    >
                      <ArrowUp size={18} color={COLORS.ink} strokeWidth={2.5} />
                    </PressableSurface>
                    <PressableSurface
                      onPress={() => move(index, 1)}
                      pressOffset={1}
                      disabled={index === candidates.length - 1}
                      accessibilityLabel={'Move ' + candidate.name + ' down'}
                      style={styles.arrow}
                    >
                      <ArrowDown size={18} color={COLORS.ink} strokeWidth={2.5} />
                    </PressableSurface>
                  </View>
                )}
              </View>
            ))}
          </View>
          {candidates.length < 2 && (
            <EmptyState
              title="This ballot isn’t ready"
              message="Ranked voting requires at least two candidates."
            />
          )}
          {reviewing && (
            <Card>
              <Text style={TYPE.heading}>Your vote is final.</Text>
              <Text style={[TYPE.secondary, { marginTop: 8 }]}>
                Once submitted, your rankings cannot be changed.
              </Text>
            </Card>
          )}
          {!!submitError && <Notice tone="error" title="Couldn’t submit your vote">{submitError}</Notice>}
          <Button
            size="lg"
            variant="civic"
            fullWidth
            disabled={candidates.length < 2}
            loading={submitting}
            onPress={() => (reviewing ? void submit() : setReviewing(true))}
          >
            {reviewing ? 'Confirm & cast vote' : 'Review rankings'}
          </Button>
          {reviewing && (
            <Button variant="ghost" disabled={submitting} onPress={() => setReviewing(false)}>
              Change rankings
            </Button>
          )}
          <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 4 }}>
            <LockKeyhole size={15} color={COLORS.inkSecondary} />
            <Text style={[TYPE.caption, { flex: 1 }]}>Your rankings are encrypted before submission.</Text>
          </View>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  candidate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    backgroundColor: COLORS.paper,
    ...SHADOW.sm,
  },
  rank: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.small,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    backgroundColor: COLORS.blueTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    minWidth: 40,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.canvas,
    borderWidth: BORDER.thin,
    borderColor: COLORS.wire,
    borderRadius: RADIUS.small,
  },
});
