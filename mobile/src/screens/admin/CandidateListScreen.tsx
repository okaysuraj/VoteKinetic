import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const CandidateListScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { user } = useAuth();

  const [election, setElection] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchElection = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    try {
      let targetId = electionId;
      if (!targetId) {
        const allRes = await electionApi.listAll(user).catch(() => ({ elections: [] }));
        const list = allRes.elections || [];
        if (list.length > 0) {
          targetId = list[0].id;
        }
      }
      if (targetId) {
        const res = await electionApi.getById(user, targetId);
        setElection(res.election);
      }
    } catch (err) {
      console.error('Failed to load candidate list', err);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchElection();
    }, [user, electionId])
  );

  const handleDeleteCandidate = async (candidateId: string) => {
    if (!user || !electionId) return;
    Alert.alert(
      'Remove Candidate',
      'Are you sure you want to remove this candidate from the official slate?',
      [
        { text: 'CANCEL', style: 'cancel' },
        {
          text: 'REMOVE',
          style: 'destructive',
          onPress: async () => {
            try {
              await electionApi.deleteCandidate(user, electionId, candidateId);
              fetchElection();
            } catch (err: any) {
              Alert.alert('Error', err?.message || 'Failed to remove candidate.');
            }
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
        <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkMuted, marginTop: 12 }}>
          LOADING REGISTERED CANDIDATE SLATE...
        </Text>
      </SafeAreaView>
    );
  }

  const candidates = election?.candidates || [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.navigate('ElectionAdminDashboard')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO ADMIN CONSOLE
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="live" label="CANDIDATE SLATE" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              SLATE COUNT: {candidates.length}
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
            {election?.title || 'Electoral Candidates'}
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Official nominees registered for this election docket. Voters will select from this certified roster.
          </Text>
        </View>

        <CivicCard headerPrefix="// REGISTERED NOMINEES" title="CERTIFIED CANDIDATES" shadow="md">
          <View style={{ gap: 12 }}>
            {candidates.length > 0 ? (
              candidates.map((cand: any, idx: number) => (
                <View
                  key={cand.id || idx}
                  style={{
                    padding: 14,
                    backgroundColor: CIVIC_TOKENS.canvas,
                    borderWidth: 1.5,
                    borderColor: CIVIC_TOKENS.ink,
                    gap: 6,
                  }}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 16, color: CIVIC_TOKENS.ink }}>
                      {cand.name}
                    </Text>
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.civicBlue, fontWeight: 'bold' }}>
                      POSITION #{idx + 1}
                    </Text>
                  </View>

                  {cand.bio ? (
                    <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary }}>
                      {cand.bio}
                    </Text>
                  ) : null}

                  <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
                    <BrutalistButton
                      variant="outline"
                      size="sm"
                      onPress={() => handleDeleteCandidate(cand.id)}
                      icon={<Trash2 size={14} color={CIVIC_TOKENS.civicRed} />}
                    >
                      REMOVE
                    </BrutalistButton>
                  </View>
                </View>
              ))
            ) : (
              <View style={{ padding: 24, backgroundColor: CIVIC_TOKENS.canvas, borderWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle, alignItems: 'center' }}>
                <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink, marginBottom: 4 }}>
                  NO NOMINEES ENROLLED
                </Text>
                <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary, textAlign: 'center' }}>
                  No candidates have been registered for this election slate yet.
                </Text>
              </View>
            )}

            <BrutalistButton
              variant="primary"
              size="md"
              fullWidth
              onPress={() => navigation.navigate('AddCandidate', { electionId })}
              icon={<Plus size={16} color={CIVIC_TOKENS.paper} />}
            >
              ENROLL NEW CANDIDATE
            </BrutalistButton>

            <BrutalistButton
              variant="outline"
              size="md"
              fullWidth
              onPress={() => navigation.navigate('ElectionAdminDashboard')}
            >
              RETURN TO ADMIN DASHBOARD
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
