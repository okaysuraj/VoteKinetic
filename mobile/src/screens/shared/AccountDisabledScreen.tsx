import React from 'react';
import { View, Text, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { UserX, ShieldAlert, ArrowLeft, Mail } from 'lucide-react-native';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const AccountDisabledScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const handleAppeal = () => {
    Alert.alert(
      'Sovereign Clerk Support',
      'An administrative grievance ticket has been drafted. Please present primary physical identity credentials at your municipal precinct board or transmit accredited documents to support@votekinetic.internal.',
      [{ text: 'ACKNOWLEDGE', style: 'default' }]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Header Title Banner */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="closed" label="CREDENTIAL FROZEN" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted, textTransform: 'uppercase' }}>
              ROSTER STATUS: HOLD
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
            ACCOUNT SUSPENDED
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            This citizen identity has been placed on administrative hold by the sovereign electoral commission.
          </Text>
        </View>

        {/* Civic Card */}
        <CivicCard
          headerPrefix="// ENROLLMENT DISPUTE"
          title="CREDENTIAL HOLD RECORD"
          shadow="lg"
        >
          <View style={{ gap: 20 }}>
            <View
              style={{
                borderBottomWidth: 2,
                borderColor: CIVIC_TOKENS.ink,
                paddingBottom: 16,
                flexDirection: 'row',
                alignItems: 'flex-start',
                gap: 14,
              }}
            >
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderWidth: 2,
                  borderColor: CIVIC_TOKENS.ink,
                  backgroundColor: '#FEE2E2',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <UserX size={24} color="#991B1B" />
              </View>
              <View style={{ flex: 1, gap: 4 }}>
                <Text
                  style={{
                    fontFamily: 'SpaceGrotesk_700Bold',
                    fontSize: 16,
                    color: CIVIC_TOKENS.ink,
                    textTransform: 'uppercase',
                  }}
                >
                  Roster Disqualification
                </Text>
                <Text
                  style={{
                    fontFamily: 'SpaceMono_400Regular',
                    fontSize: 11,
                    color: CIVIC_TOKENS.inkMuted,
                  }}
                >
                  HOLD ID: #DIS-99201 // JURISDICTION: DIST-04
                </Text>
              </View>
            </View>

            <View
              style={{
                padding: 14,
                backgroundColor: CIVIC_TOKENS.canvas,
                borderWidth: 1,
                borderColor: CIVIC_TOKENS.wireSubtle,
                flexDirection: 'row',
                gap: 10,
                alignItems: 'flex-start',
              }}
            >
              <ShieldAlert size={16} color={CIVIC_TOKENS.civicRed} style={{ marginTop: 2 }} />
              <Text
                style={{
                  flex: 1,
                  fontFamily: 'SpaceMono_400Regular',
                  fontSize: 11,
                  color: CIVIC_TOKENS.inkSecondary,
                  lineHeight: 16,
                }}
              >
                Voting tokens cannot be generated while an accreditation challenge is active. Present physical identity credentials at your local municipal clerk.
              </Text>
            </View>

            <View style={{ gap: 12, paddingTop: 8 }}>
              <BrutalistButton
                variant="primary"
                size="md"
                fullWidth
                onPress={() => navigation.navigate('Login')}
                icon={<ArrowLeft size={16} color={CIVIC_TOKENS.paper} />}
              >
                RETURN TO LOGIN TERMINAL
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onPress={handleAppeal}
                icon={<Mail size={16} color={CIVIC_TOKENS.ink} />}
              >
                APPEAL DISQUALIFICATION
              </BrutalistButton>
            </View>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
