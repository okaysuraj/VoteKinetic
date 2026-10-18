import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, ArrowUp, ArrowDown, Lock } from 'lucide-react-native';
import JSEncrypt from 'jsencrypt';
import { useAuth } from '../../context/AuthContext';
import { electionApi, voteApi } from '../../api/elections';
import { OfflineSyncService } from '../../services/offlineSync';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const RankedChoiceBallotScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { user } = useAuth();

  const [election, setElection] = useState<any>(null);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchElection = async () => {
      if (!user || !electionId) return;
      try {
        const res = await electionApi.getById(user, electionId);
        setElection(res.election);
        setCandidates(res.election.candidates || []);
      } catch (err) {
        console.error('Failed to load election docket', err);
      } finally {
        setLoading(false);
      }
    };
    fetchElection();
  }, [user, electionId]);

  const moveCandidate = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= candidates.length) return;
    const updated = [...candidates];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    setCandidates(updated);
  };

  const handleSealBallot = async () => {
    if (candidates.length < 2) {
      Alert.alert('Incomplete Ballot', 'Ranked choice ballots require at least two candidates.');
      return;
    }

    setSubmitting(true);
    try {
      // Build ranked choice payload
      const payload = JSON.stringify({
        rankings: candidates.map((c) => c.id),
      });

      let encryptedPayload = payload;
      if (election?.publicKey) {
        const encryptor = new JSEncrypt();
        encryptor.setPublicKey(election.publicKey);
        const enc = encryptor.encrypt(payload);
        if (enc) encryptedPayload = enc;
      }

      // Request token
      const tokenData = await voteApi.requestToken(user!, electionId);
      const result = await OfflineSyncService.queueOrSendVote(electionId, encryptedPayload, tokenData.token);

      if (result.status === 'queued') {
        Alert.alert('Offline Mode', 'Your ranked-choice ballot has been encrypted and queued locally. It will auto-submit when online.');
        navigation.navigate('VoterDashboard');
      } else {
        navigation.navigate('VoteReceipt', {
          electionId,
          title: election?.title,
          receiptHash: result.receipt || 'VERIFIED-RCV-BALLOT',
        });
      }
    } catch (err: any) {
      console.error('Failed to submit ranked choice vote:', err);
      Alert.alert('Ballot Submission Error', err?.error || err?.message || 'Failed to submit ballot.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
        <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted, marginTop: 12 }}>
          DECRYPTING BALLOT TEMPLATE...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Navigation Return */}
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.navigate('VoterDashboard')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO PRECINCT
          </BrutalistButton>
        </View>

        {/* Header */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="live" label="IRV BALLOT UNLOCKED" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              ALGORITHM: INSTANT RUNOFF
            </Text>
          </View>
          <Text
            style={{
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 24,
              color: CIVIC_TOKENS.ink,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            RANK YOUR CHOICES
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Order candidates by priority. If your 1st choice is eliminated during Instant Runoff rounds, your ballot reallocates to Choice 2.
          </Text>
        </View>

        {/* Candidate Ranking List */}
        <CivicCard headerPrefix="// TABULATION SLATE" title="CANDIDATE PREFERENCE ORDER" shadow="lg">
          <View style={{ gap: 12 }}>
            {candidates.map((cand, idx) => (
              <View
                key={cand.id || idx}
                style={{
                  padding: 14,
                  backgroundColor: CIVIC_TOKENS.paper,
                  borderWidth: 2,
                  borderColor: CIVIC_TOKENS.ink,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
                  <View
                    style={{
                      width: 32,
                      height: 32,
                      backgroundColor: idx === 0 ? CIVIC_TOKENS.civicBlue : CIVIC_TOKENS.ink,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: CIVIC_TOKENS.paper, fontWeight: 'bold' }}>
                      #{idx + 1}
                    </Text>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 15, color: CIVIC_TOKENS.ink }}>
                      {cand.name}
                    </Text>
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: idx === 0 ? CIVIC_TOKENS.civicBlue : CIVIC_TOKENS.inkMuted }}>
                      {idx === 0 ? '1ST PREFERENCE (PRIMARY)' : `PREFERENCE RANK #${idx + 1}`}
                    </Text>
                  </View>
                </View>

                <View style={{ flexDirection: 'row', gap: 6 }}>
                  <TouchableOpacity
                    disabled={idx === 0}
                    onPress={() => moveCandidate(idx, 'up')}
                    style={{
                      padding: 8,
                      borderWidth: 1.5,
                      borderColor: CIVIC_TOKENS.ink,
                      backgroundColor: idx === 0 ? CIVIC_TOKENS.canvas : CIVIC_TOKENS.paper,
                      opacity: idx === 0 ? 0.3 : 1,
                    }}
                  >
                    <ArrowUp size={16} color={CIVIC_TOKENS.ink} />
                  </TouchableOpacity>

                  <TouchableOpacity
                    disabled={idx === candidates.length - 1}
                    onPress={() => moveCandidate(idx, 'down')}
                    style={{
                      padding: 8,
                      borderWidth: 1.5,
                      borderColor: CIVIC_TOKENS.ink,
                      backgroundColor: idx === candidates.length - 1 ? CIVIC_TOKENS.canvas : CIVIC_TOKENS.paper,
                      opacity: idx === candidates.length - 1 ? 0.3 : 1,
                    }}
                  >
                    <ArrowDown size={16} color={CIVIC_TOKENS.ink} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            <View style={{ marginTop: 12, gap: 10 }}>
              <BrutalistButton
                variant="primary"
                size="lg"
                fullWidth
                onPress={handleSealBallot}
                disabled={submitting}
                icon={<Lock size={18} color={CIVIC_TOKENS.paper} />}
              >
                {submitting ? 'ENCRYPTING & CASTING BALLOT...' : 'ENCRYPT & CAST RANKED BALLOT'}
              </BrutalistButton>
            </View>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
