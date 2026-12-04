import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { Fingerprint, LockKeyhole } from 'lucide-react-native';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { COLORS, TYPE } from '../../theme';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as LocalAuthentication from 'expo-local-authentication';
import JSEncrypt from 'jsencrypt';
import { useAuth } from '../../context/AuthContext';
import { voteApi } from '../../api/elections';
import { OfflineSyncService } from '../../services/offlineSync';

export const VoteReviewScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { user } = useAuth();

  const { electionId, title, publicKey, candidate } = route.params || {};

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirmVote = async () => {
    setIsSubmitting(true);
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (hasHardware && isEnrolled) {
        const authResult = await LocalAuthentication.authenticateAsync({
          promptMessage: 'Authenticate to cast vote securely',
        });
        if (!authResult.success) {
          setIsSubmitting(false);
          Alert.alert('Authentication Failed', 'You must authenticate to cast a vote.');
          return;
        }
      }

      // Cryptographic vote packaging
      const payload = JSON.stringify({ candidateId: candidate.id });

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
        Alert.alert('Offline Mode', 'Your vote is cryptographically sealed and queued locally. It will automatically submit once internet is restored.');
        navigation.navigate('VoterDashboard');
      } else {
        navigation.navigate('VoteReceipt', {
          electionId,
          title,
          candidate,
          receiptHash: result.receipt
        });
      }
    } catch (error: any) {
      console.error('Vote submission error:', error);
      Alert.alert(
        'Vote Failed',
        error?.error || error?.message || 'Failed to submit your vote. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return <Screen title="Review your vote." subtitle={title} onBack={isSubmitting ? undefined : () => goBack(navigation)}>
    {!candidate ? <EmptyState title="Choose a candidate first" message="Return to the ballot to make your selection." action="Back to ballot" onAction={() => goBack(navigation)} /> : <>
      <Card title="Your selection">
        <View style={{ gap: 8 }}>
          <Text style={TYPE.title}>{candidate.name}</Text>
          {!!candidate.party && <Text style={TYPE.secondary}>{candidate.party}</Text>}
          <Text style={[TYPE.caption, { marginTop: 12 }]}>Election</Text>
          <Text style={TYPE.body}>{title}</Text>
        </View>
      </Card>
      <View style={{ padding: 20, backgroundColor: COLORS.amberTint, borderRadius: 18, gap: 8 }}>
        <Text style={TYPE.heading}>Take a moment to check.</Text>
        <Text style={TYPE.secondary}>Once submitted, your vote cannot be changed. Make sure this is the choice you want to make.</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 4 }}>
        <LockKeyhole size={20} color={COLORS.civicBlue} />
        <Text style={[TYPE.secondary, { flex: 1 }]}>Your selection is encrypted on this device before submission.</Text>
      </View>
      <Button size="lg" fullWidth loading={isSubmitting} iconLeft={<Fingerprint size={21} color={COLORS.paper} />} onPress={handleConfirmVote}>
        {isSubmitting ? 'Submitting your vote…' : 'Confirm & cast vote'}
      </Button>
      <Button variant="ghost" disabled={isSubmitting} onPress={() => goBack(navigation)}>Change selection</Button>
    </>}
  </Screen>;
};
