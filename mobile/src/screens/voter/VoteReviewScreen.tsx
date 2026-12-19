import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { View, Text } from 'react-native';
import { Fingerprint, LockKeyhole } from 'lucide-react-native';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { Notice } from '../../components/ui/Details';
import { COLORS, TYPE } from '../../theme';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as LocalAuthentication from 'expo-local-authentication';
import JSEncrypt from 'jsencrypt';
import { useAuth } from '../../context/AuthContext';
import { voteApi, type ElectionDetail } from '../../api/elections';
import { OfflineSyncService } from '../../services/offlineSync';

export const VoteReviewScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { user } = useAuth();

  const { electionId, title, publicKey, candidate, candidates, electionType } = route.params || {};
  const isMultiChoice = electionType === 'MULTI_CHOICE' || Array.isArray(candidates);
  const selectedList: ElectionDetail['candidates'] = isMultiChoice
    ? (candidates || (candidate ? [candidate] : []))
    : candidate
      ? [candidate]
      : [];

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [queuedOffline, setQueuedOffline] = useState(false);

  const handleConfirmVote = async () => {
    if (selectedList.length === 0 || isSubmitting) return;
    setIsSubmitting(true);
    setError('');
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (hasHardware && isEnrolled) {
        const authResult = await LocalAuthentication.authenticateAsync({
          promptMessage: 'Authenticate to cast vote securely',
        });
        if (!authResult.success) {
          setIsSubmitting(false);
          setError('Authentication failed. You must authenticate to cast a vote.');
          return;
        }
      }

      // Cryptographic vote packaging (matches backend tally.service.ts)
      const payload = isMultiChoice
        ? JSON.stringify({ candidateIds: selectedList.map(c => c.id) })
        : JSON.stringify({ candidateId: selectedList[0].id });

      // Strict Cryptographic Sealing: Ensure election public key exists and payload is sealed
      if (!publicKey) {
        throw new Error('Election public key is unavailable. Ballot cannot be sealed.');
      }
      const encryptor = new JSEncrypt();
      encryptor.setPublicKey(publicKey);
      const enc = encryptor.encrypt(payload);
      if (!enc) {
        throw new Error('Cryptographic ballot encryption failed. Ballot was not transmitted.');
      }
      const encryptedPayload = enc;

      const tokenData = await voteApi.requestToken(user!, electionId);
      const result = await OfflineSyncService.queueOrSendVote(electionId, encryptedPayload, tokenData.token);

      if (result.status === 'queued') {
        setQueuedOffline(true);
      } else {
        navigation.navigate('VoteReceipt', {
          electionId,
          title,
          candidate: selectedList[0],
          receiptHash: result.receipt,
        });
      }
    } catch (err: any) {
      console.error('Vote submission error:', err);
      setError(err?.error || err?.message || 'Failed to submit your vote. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Screen title="Review your vote." subtitle={title} onBack={isSubmitting || queuedOffline ? undefined : () => goBack(navigation)}>
      {selectedList.length === 0 ? (
        <EmptyState
          title="Choose a candidate first"
          message="Return to the ballot to make your selection."
          action="Back to ballot"
          onAction={() => goBack(navigation)}
        />
      ) : queuedOffline ? (
        <>
          <Notice tone="info" title="Saved for submission (offline mode)">
            Your vote is cryptographically sealed and queued locally. It will automatically submit once internet is restored.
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
          <Card title={isMultiChoice ? `Your selections (${selectedList.length})` : 'Your selection'}>
            <View style={{ gap: 14 }}>
              {selectedList.map((item, idx) => (
                <View key={item.id} style={{ gap: 4, paddingTop: idx > 0 ? 10 : 0 }}>
                  <Text style={TYPE.title}>{item.name}</Text>
                  {!!item.bio && <Text style={TYPE.secondary}>{item.bio}</Text>}
                </View>
              ))}
              <View style={{ marginTop: 6, gap: 2 }}>
                <Text style={TYPE.caption}>Election</Text>
                <Text style={TYPE.body}>{title}</Text>
              </View>
            </View>
          </Card>
          <View
            style={{
              padding: 16,
              backgroundColor: COLORS.amberTint,
              borderWidth: 2,
              borderColor: COLORS.wire,
              borderLeftWidth: 5,
              borderLeftColor: COLORS.civicAmber,
              gap: 6,
            }}
          >
            <Text style={TYPE.heading}>Take a moment to check.</Text>
            <Text style={[TYPE.secondary, { color: COLORS.ink }]}>
              Once submitted, your vote cannot be changed. Make sure this is the choice you want to make.
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 4 }}>
            <LockKeyhole size={18} color={COLORS.civicBlue} />
            <Text style={[TYPE.secondary, { flex: 1 }]}>
              Your selection is encrypted on this device before submission.
            </Text>
          </View>
          {!!error && <Notice tone="error" title="Vote failed">{error}</Notice>}
          <Button
            size="lg"
            variant="civic"
            fullWidth
            loading={isSubmitting}
            iconLeft={<Fingerprint size={20} color={COLORS.paper} />}
            onPress={() => void handleConfirmVote()}
          >
            {isSubmitting ? 'Submitting your vote…' : 'Confirm & cast vote'}
          </Button>
          <Button variant="ghost" disabled={isSubmitting} onPress={() => goBack(navigation)}>
            Change selection
          </Button>
        </>
      )}
    </Screen>
  );
};
