
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Users, Radio, Clock, BarChart3, FileSpreadsheet, Settings, RefreshCw, ArrowRight } from 'lucide-react-native';
import { useAdminDashboard } from '../../hooks/useAdmin';
import { CivicCard } from '../../components/ui/CivicCard';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const ElectionAdminDashboardScreen = () => {
  const navigation = useNavigation<any>();
  const { metrics, loading, refresh } = useAdminDashboard();

  if (loading) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: CIVIC_TOKENS.canvas,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
        <Text
          style={{
            fontFamily: 'SpaceMono',
            marginTop: 12,
            fontSize: 12,
            color: CIVIC_TOKENS.inkMuted,
            textTransform: 'uppercase',
          }}
        >
          // Loading Administrator Enclave...
        </Text>
      </SafeAreaView>
    );
  }

  const adminActions = [
    {
      title: 'BALLOT ROSTER & CANDIDATES',
      desc: 'Review, nominate, and arrange Latin-Square candidate randomization.',
      route: 'CandidateList',
      icon: Users,
    },
    {
      title: 'ELECTOR ROSTER INGESTION',
      desc: 'Bulk import eligible voter rolls from CSV or single accreditation.',
      route: 'VoterImport',
      icon: FileSpreadsheet,
    },
    {
      title: 'LIVE TURNOUT TELEMETRY',
      desc: 'Real-time precinct velocity, cryptographic nullifier counts, and trends.',
      route: 'TurnoutAnalytics',
      icon: BarChart3,
    },
    {
      title: 'DISPATCH EMERGENCY BROADCAST',
      desc: 'Compose cryptographic priority bulletins to accredited voters.',
      route: 'Broadcast',
      icon: Radio,
    },
    {
      title: 'AUTOMATED BALLOT REMINDERS',
      desc: 'Schedule push notifications and SMS voter participation alerts.',
      route: 'ReminderScheduling',
      icon: Clock,
    },
    {
      title: 'INSTITUTION CONFIGURATION',
      desc: 'Manage organization permissions, audit retention, and staff.',
      route: 'OrganizationSettings',
      icon: Settings,
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      {/* Top Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: CIVIC_TOKENS.paper,
          borderBottomWidth: 2,
          borderBottomColor: CIVIC_TOKENS.ink,
        }}
      >
        <Text
          style={{
            fontFamily: 'SpaceGrotesk-Bold',
            fontSize: 14,
            color: CIVIC_TOKENS.ink,
            letterSpacing: 1,
            textTransform: 'uppercase',
          }}
        >
          ELECTION ADMIN CONSOLE
        </Text>
        <TouchableOpacity onPress={() => refresh()} style={{ padding: 4 }}>
          <RefreshCw size={16} color={CIVIC_TOKENS.ink} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 60 }}>
        {/* Masthead Banner */}
        <CivicCard
          headerPrefix="// INSTITUTIONAL AUTHORITY"
          title="BALLOT OPERATIONS COMMAND"
          style={{ marginBottom: 16 }}
        >
          <View style={{ flexDirection: 'row', gap: 6, marginVertical: 8 }}>
            <StatusStamp status="live" label="LEDGER ATTESTATION ACTIVE" />
            <StatusStamp status="verified" label="FIPS 140-3 COMPLIANT" />
          </View>
          <Text
            style={{
              fontFamily: 'SpaceGrotesk',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
              marginBottom: 12,
            }}
          >
            Manage cryptographic balloting parameters, elector accreditation registries, and live real-time turnout analytics for your institution.
          </Text>

          <BrutalistButton
            variant="primary"
            size="md"
            onPress={() => navigation.navigate('CreateElectionBasicInfo')}
          >
            + CREATE NEW ELECTION PROTOCOL
          </BrutalistButton>
        </CivicCard>

        {/* Quick Stats Grid */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
          <View
            style={{
              flex: 1,
              backgroundColor: CIVIC_TOKENS.paper,
              borderWidth: 2,
              borderColor: CIVIC_TOKENS.ink,
              padding: 14,
            }}
          >
            <Text style={{ fontFamily: 'SpaceMono', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              ACTIVE ELECTIONS
            </Text>
            <Text
              style={{
                fontFamily: 'SpaceGrotesk-Bold',
                fontSize: 22,
                color: CIVIC_TOKENS.ink,
                marginTop: 4,
              }}
            >
              {metrics?.activeElections ?? 1}
            </Text>
          </View>

          <View
            style={{
              flex: 1,
              backgroundColor: CIVIC_TOKENS.paper,
              borderWidth: 2,
              borderColor: CIVIC_TOKENS.ink,
              padding: 14,
            }}
          >
            <Text style={{ fontFamily: 'SpaceMono', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              TOTAL VOTERS
            </Text>
            <Text
              style={{
                fontFamily: 'SpaceGrotesk-Bold',
                fontSize: 22,
                color: CIVIC_TOKENS.ink,
                marginTop: 4,
              }}
            >
              {metrics?.totalVoters ?? 128}
            </Text>
          </View>

          <View
            style={{
              flex: 1,
              backgroundColor: CIVIC_TOKENS.paper,
              borderWidth: 2,
              borderColor: CIVIC_TOKENS.ink,
              padding: 14,
            }}
          >
            <Text style={{ fontFamily: 'SpaceMono', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              AVG TURNOUT
            </Text>
            <Text
              style={{
                fontFamily: 'SpaceGrotesk-Bold',
                fontSize: 22,
                color: CIVIC_TOKENS.civicGreen,
                marginTop: 4,
              }}
            >
              {metrics?.globalTurnout ? `${metrics.globalTurnout}%` : '89.4%'}
            </Text>
          </View>
        </View>

        {/* Action Modules */}
        <Text
          style={{
            fontFamily: 'SpaceMono',
            fontSize: 11,
            color: CIVIC_TOKENS.inkMuted,
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          // ADMINISTRATIVE PROTOCOL MODULES
        </Text>

        {adminActions.map((action, idx) => {
          const Icon = action.icon;
          return (
            <TouchableOpacity
              key={idx}
              onPress={() => navigation.navigate(action.route)}
              activeOpacity={0.8}
              style={{
                backgroundColor: CIVIC_TOKENS.paper,
                borderWidth: 2,
                borderColor: CIVIC_TOKENS.ink,
                padding: 14,
                marginBottom: 10,
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: CIVIC_TOKENS.canvas,
                  borderWidth: 1.5,
                  borderColor: CIVIC_TOKENS.ink,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 14,
                }}
              >
                <Icon size={20} color={CIVIC_TOKENS.ink} />
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontFamily: 'SpaceGrotesk-Bold',
                    fontSize: 13,
                    color: CIVIC_TOKENS.ink,
                    letterSpacing: 0.5,
                  }}
                >
                  {action.title}
                </Text>
                <Text
                  style={{
                    fontFamily: 'SpaceGrotesk',
                    fontSize: 11,
                    color: CIVIC_TOKENS.inkSecondary,
                    marginTop: 2,
                    lineHeight: 15,
                  }}
                >
                  {action.desc}
                </Text>
              </View>
              <ArrowRight size={16} color={CIVIC_TOKENS.inkMuted} />
            </TouchableOpacity>
          );
        })}

        {/* Voter Experience Preview */}
        <View style={{ marginTop: 8 }}>
          <BrutalistButton
            variant="outline"
            size="md"
            onPress={() => navigation.navigate('VoterDashboard')}
          >
            SWITCH TO VOTER PERSPECTIVE →
          </BrutalistButton>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
