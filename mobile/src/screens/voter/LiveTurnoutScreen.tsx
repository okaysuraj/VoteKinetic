import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, RefreshCw } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const LiveTurnoutScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [analytics, setAnalytics] = useState<any>(null);

  const fetchTurnout = async () => {
    if (!user || !electionId) return;
    try {
      const res = await adminApi.getTurnoutAnalytics(user, electionId);
      setAnalytics(res);
    } catch (err) {
      console.error('Failed to load turnout analytics', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTurnout();
  }, [user, electionId]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchTurnout();
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
        <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkMuted, marginTop: 12 }}>
          CONNECTING TO LIVE CONSENSUS MESH...
        </Text>
      </SafeAreaView>
    );
  }

  const turnoutPct = analytics?.turnoutPercentage || 0;
  const totalEligible = analytics?.totalEligible || 0;
  const totalVotes = analytics?.totalVotes || 0;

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
            <StatusStamp status="live" label="LIVE PARTICIPATION" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              TELEMETRY FEED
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
            {analytics?.title || 'Electoral Assembly Turnout'}
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Real-time, zero-knowledge participation rates across certified precincts. Individual candidate choices remain blinded.
          </Text>
        </View>

        {/* Big Turnout Percentage Bento */}
        <CivicCard headerPrefix="// TURNOUT METRIC" title="OVERALL ELECTOR TURNOUT" shadow="lg">
          <View style={{ alignItems: 'center', paddingVertical: 16 }}>
            <Text
              style={{
                fontFamily: 'SpaceGrotesk_700Bold',
                fontSize: 52,
                color: CIVIC_TOKENS.ink,
              }}
            >
              {turnoutPct.toFixed(1)}%
            </Text>
            <Text
              style={{
                fontFamily: 'SpaceMono_400Regular',
                fontSize: 11,
                color: CIVIC_TOKENS.civicBlue,
                textTransform: 'uppercase',
                marginTop: 4,
              }}
            >
              [ACCREDITED PARTICIPATION]
            </Text>
          </View>

          {/* Progress Bar */}
          <View style={{ height: 12, backgroundColor: CIVIC_TOKENS.canvas, borderWidth: 1, borderColor: CIVIC_TOKENS.ink, marginBottom: 16 }}>
            <View
              style={{
                height: '100%',
                width: `${Math.min(100, Math.max(0, turnoutPct))}%`,
                backgroundColor: CIVIC_TOKENS.civicBlue,
              }}
            />
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderTopWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle }}>
            <View>
              <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                BALLOTS SEALED
              </Text>
              <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 18, color: CIVIC_TOKENS.ink }}>
                {totalVotes.toLocaleString()}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                ELIGIBLE ELECTORS
              </Text>
              <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 18, color: CIVIC_TOKENS.ink }}>
                {totalEligible.toLocaleString()}
              </Text>
            </View>
          </View>

          <View style={{ gap: 12, marginTop: 16 }}>
            <BrutalistButton
              variant="outline"
              size="md"
              fullWidth
              onPress={handleRefresh}
              disabled={refreshing}
              icon={<RefreshCw size={16} color={CIVIC_TOKENS.ink} />}
            >
              {refreshing ? 'REFRESHING FEED...' : 'REFRESH LIVE TELEMETRY'}
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
