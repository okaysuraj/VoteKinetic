import React from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Lock, ArrowLeft, BarChart3 } from 'lucide-react-native';
import { useElection } from '../../hooks/useElections';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const ElectionClosedScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { election, loading } = useElection(electionId || '');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.navigate('VoterDashboard')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO PRECINCT DASHBOARD
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="closed" label="POLLS SEALED" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              DOCKET #{electionId ? electionId.substring(0, 8) : 'CONCLUDED'}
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
            {election?.title || 'Electoral Assembly Docket'}
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            The voting window for this ballot docket has officially closed. Cryptographic private keys have been unsealed and official tally tabulation is complete.
          </Text>
        </View>

        <CivicCard headerPrefix="// CERTIFIED OUTCOME" title="TALLY AVAILABILITY" shadow="md">
          <View style={{ gap: 16 }}>
            <View
              style={{
                padding: 14,
                backgroundColor: CIVIC_TOKENS.canvas,
                borderWidth: 1,
                borderColor: CIVIC_TOKENS.wireSubtle,
                flexDirection: 'row',
                gap: 12,
                alignItems: 'center',
              }}
            >
              <Lock size={24} color={CIVIC_TOKENS.civicAmber} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 13, color: CIVIC_TOKENS.ink, textTransform: 'uppercase' }}>
                  Ballot Ledger Immutable
                </Text>
                <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary }}>
                  No additional encrypted ballots can be admitted. Tally records are sealed under zero-knowledge proofs.
                </Text>
              </View>
            </View>

            <BrutalistButton
              variant="primary"
              size="lg"
              fullWidth
              onPress={() => navigation.navigate('ElectionResultsOverview', { electionId })}
              icon={<BarChart3 size={18} color={CIVIC_TOKENS.paper} />}
            >
              VIEW CERTIFIED RESULTS & TALLY
            </BrutalistButton>

            <BrutalistButton
              variant="outline"
              size="md"
              fullWidth
              onPress={() => navigation.navigate('ElectionsList')}
            >
              BROWSE ACTIVE JURISDICTION BALLOTS
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
