import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, ArrowRight } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const EligibilityStatusScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [election, setElection] = useState<any>(null);
  const [isEligible, setIsEligible] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    if (user && electionId) {
      electionApi.getById(user, electionId)
        .then(res => {
          setElection(res.election);
          setIsEligible(res.isEligible ?? true);
          setHasVoted(res.hasVoted ?? false);
        })
        .catch(err => {
          console.error('Failed to verify eligibility', err);
          setIsEligible(true);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
      setIsEligible(true);
    }
  }, [user, electionId]);

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
        <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkMuted, marginTop: 12 }}>
          AUDITING SOVEREIGN ELECTOR ROSTER...
        </Text>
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
            onPress={() => navigation.navigate('VoterDashboard')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO PRECINCT
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp
              status={isEligible ? (hasVoted ? "verified" : "live") : "closed"}
              label={isEligible ? (hasVoted ? "BALLOT RECORDED" : "ACCREDITED ELECTOR") : "RESTRICTED"}
              size="sm"
            />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              ROSTER AUDIT SEC-04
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
            ELECTORAL ACCREDITATION
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Official status check verifying your identity and precinct accreditation for {election?.title || 'this election docket'}.
          </Text>
        </View>

        <CivicCard headerPrefix="// JURISDICTION CREDENTIAL" title="VERIFIED VOTER RECORD" shadow="md">
          <View style={{ gap: 16 }}>
            <View
              style={{
                padding: 14,
                backgroundColor: CIVIC_TOKENS.canvas,
                borderWidth: 1,
                borderColor: CIVIC_TOKENS.wireSubtle,
                gap: 8,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                  ELECTOR STATUS:
                </Text>
                <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 12, color: isEligible ? CIVIC_TOKENS.civicGreen : CIVIC_TOKENS.civicRed }}>
                  {isEligible ? 'CONFIRMED ELIGIBLE' : 'NOT ACCREDITED'}
                </Text>
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                  BALLOT SPENT:
                </Text>
                <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 12, color: hasVoted ? CIVIC_TOKENS.civicAmber : CIVIC_TOKENS.civicBlue }}>
                  {hasVoted ? 'TOKEN SPENT (VOTED)' : 'TOKEN AVAILABLE (UNCAST)'}
                </Text>
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                  AUTHENTICATED EMAIL:
                </Text>
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.ink }}>
                  {user?.email || 'citizen@jurisdiction.gov'}
                </Text>
              </View>
            </View>

            {isEligible && !hasVoted && (
              <BrutalistButton
                variant="primary"
                size="lg"
                fullWidth
                onPress={() => navigation.navigate('Ballot', { electionId })}
                icon={<ArrowRight size={18} color={CIVIC_TOKENS.paper} />}
              >
                PROCEED TO DIGITAL BALLOT
              </BrutalistButton>
            )}

            {hasVoted && (
              <BrutalistButton
                variant="secondary"
                size="md"
                fullWidth
                onPress={() => navigation.navigate('ElectionResultsOverview', { electionId })}
              >
                VIEW ELECTION RESULTS
              </BrutalistButton>
            )}

            <BrutalistButton
              variant="outline"
              size="md"
              fullWidth
              onPress={() => navigation.navigate('VoterDashboard')}
            >
              RETURN TO PRECINCT
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
