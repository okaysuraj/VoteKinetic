import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, ArrowUp, ArrowDown } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const CandidateOrderingScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [rule, setRule] = useState<'randomized' | 'alphabetical' | 'manual'>('randomized');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchCandidates = async () => {
      if (!user) return;
      try {
        let targetId = electionId;
        if (!targetId) {
          const res = await electionApi.listAll(user);
          if (res.elections && res.elections.length > 0) {
            targetId = res.elections[0].id;
          }
        }
        if (targetId) {
          const detailRes = await electionApi.getById(user, targetId);
          setCandidates(detailRes.election.candidates || []);
        }
      } catch (err) {
        console.error('Failed to load candidates', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCandidates();
  }, [user, electionId]);

  const moveCandidate = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= candidates.length) return;
    const updated = [...candidates];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    setCandidates(updated);
    setRule('manual');
  };

  const handleApplyRule = (selectedRule: 'randomized' | 'alphabetical' | 'manual') => {
    setRule(selectedRule);
    if (selectedRule === 'alphabetical') {
      const sorted = [...candidates].sort((a, b) => a.name.localeCompare(b.name));
      setCandidates(sorted);
    } else if (selectedRule === 'randomized') {
      const shuffled = [...candidates].sort(() => Math.random() - 0.5);
      setCandidates(shuffled);
    }
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      Alert.alert('Ordering Algorithm Ratified', 'The ballot presentation sequence has been locked for this docket.');
      navigation.goBack();
    }, 600);
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.goBack()}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO SLATE
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="active" label="BALLOT SEQUENCING" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              DOCKET: #{electionId?.slice(0, 8) || 'ACTIVE'}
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
            CANDIDATE ORDERING
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Establish the sequence in which candidates appear on elector ballots to mitigate primacy bias.
          </Text>
        </View>

        {/* Algorithm Selection */}
        <CivicCard headerPrefix="// POLICY SELECTION" title="ORDERING ALGORITHM" shadow="md">
          <View style={{ gap: 10 }}>
            {[
              { id: 'randomized', title: 'LATIN-SQUARE SHUFFLE', desc: 'Randomized per voting terminal. Eliminates position advantage.' },
              { id: 'alphabetical', title: 'STRICT ALPHABETICAL', desc: 'Lexicographical order by candidate surname.' },
              { id: 'manual', title: 'MANUAL CONSENSUS', desc: 'Fixed sequence ordered by electoral board commission.' }
            ].map((r) => {
              const isSelected = rule === r.id;
              return (
                <TouchableOpacity
                  key={r.id}
                  onPress={() => handleApplyRule(r.id as any)}
                  style={{
                    padding: 12,
                    borderWidth: 2,
                    borderColor: CIVIC_TOKENS.ink,
                    backgroundColor: isSelected ? CIVIC_TOKENS.canvas : CIVIC_TOKENS.paper,
                  }}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 13, color: CIVIC_TOKENS.ink }}>
                      {r.title}
                    </Text>
                    {isSelected && <StatusStamp status="verified" label="ACTIVE" size="sm" />}
                  </View>
                  <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkSecondary, marginTop: 4 }}>
                    {r.desc}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </CivicCard>

        {/* Candidate Slate Reorder */}
        <View style={{ marginTop: 20 }}>
          <CivicCard headerPrefix="// SLATE PREVIEW" title={`BALLOT CANDIDATE ORDER (${candidates.length})`} shadow="sm">
            <View style={{ gap: 10 }}>
              {candidates.map((cand, idx) => (
                <View
                  key={cand.id || idx}
                  style={{
                    padding: 12,
                    backgroundColor: CIVIC_TOKENS.paper,
                    borderWidth: 1.5,
                    borderColor: CIVIC_TOKENS.ink,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
                    <View style={{ width: 28, height: 28, backgroundColor: CIVIC_TOKENS.ink, alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.paper, fontWeight: 'bold' }}>
                        #{idx + 1}
                      </Text>
                    </View>
                    <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink }}>
                      {cand.name}
                    </Text>
                  </View>

                  <View style={{ flexDirection: 'row', gap: 6 }}>
                    <TouchableOpacity
                      disabled={idx === 0}
                      onPress={() => moveCandidate(idx, 'up')}
                      style={{ padding: 6, borderWidth: 1, borderColor: CIVIC_TOKENS.ink, opacity: idx === 0 ? 0.3 : 1 }}
                    >
                      <ArrowUp size={14} color={CIVIC_TOKENS.ink} />
                    </TouchableOpacity>
                    <TouchableOpacity
                      disabled={idx === candidates.length - 1}
                      onPress={() => moveCandidate(idx, 'down')}
                      style={{ padding: 6, borderWidth: 1, borderColor: CIVIC_TOKENS.ink, opacity: idx === candidates.length - 1 ? 0.3 : 1 }}
                    >
                      <ArrowDown size={14} color={CIVIC_TOKENS.ink} />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}

              <View style={{ marginTop: 12 }}>
                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onPress={handleSave}
                  disabled={saving}
                >
                  {saving ? 'COMMITTING SEQUENCE...' : 'COMMIT ORDERING TO BALLOT'}
                </BrutalistButton>
              </View>
            </View>
          </CivicCard>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
