import React from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ShieldAlert, ArrowLeft, Key, Lock } from 'lucide-react-native';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const AccessDeniedScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Header Title Banner */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="closed" label="ERROR 403: FORBIDDEN" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted, textTransform: 'uppercase' }}>
              CLEARANCE DEFICIT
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
            ACCESS RESTRICTED
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Your accredited cryptographic credentials do not possess the authorization tier required for this terminal.
          </Text>
        </View>

        {/* Civic Card */}
        <CivicCard
          headerPrefix="// PERMISSION FAULT"
          title="SECURITY BARRIER ATTESTATION"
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
                <Lock size={24} color="#991B1B" />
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
                  Tier Violation Detected
                </Text>
                <Text
                  style={{
                    fontFamily: 'SpaceMono_400Regular',
                    fontSize: 11,
                    color: CIVIC_TOKENS.inkMuted,
                  }}
                >
                  SESSION CLEARANCE: VOTER // REQUIRED: ADMIN / OBSERVER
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
                This access attempt has been noted in the immutable audit log. To administer elections, request an administrator keypair from your electoral board.
              </Text>
            </View>

            <View style={{ gap: 12, paddingTop: 8 }}>
              <BrutalistButton
                variant="primary"
                size="md"
                fullWidth
                onPress={() => navigation.navigate('VoterDashboard')}
                icon={<ArrowLeft size={16} color={CIVIC_TOKENS.paper} />}
              >
                RETURN TO ELECTOR DASHBOARD
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onPress={() => navigation.navigate('Login')}
                icon={<Key size={16} color={CIVIC_TOKENS.ink} />}
              >
                AUTHENTICATE OTHER CREDENTIAL
              </BrutalistButton>
            </View>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
