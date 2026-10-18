import React from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ShieldCheck, ArrowLeft, ArrowRight } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const VerificationStatusScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  const userUid = user?.uid || 'USR-4492-X';
  const displayHash = '0x' + (user?.uid ? user.uid.replace(/-/g, '').slice(0, 16) : '8f2a1b9c4d8e7f01');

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
            <StatusStamp status="verified" label="ACCREDITATION CONFIRMED" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              NODE: #04-EAST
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
            VOTER ACCREDITATION
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Your cryptographic keycard has been minted and accredited against the sovereign jurisdiction roster.
          </Text>
        </View>

        <CivicCard headerPrefix="// ACCREDITATION RECORD" title="OFFICIAL KEYCARD CERTIFICATE" shadow="lg">
          <View style={{ gap: 16 }}>
            <View
              style={{
                padding: 16,
                backgroundColor: CIVIC_TOKENS.canvas,
                borderWidth: 2,
                borderColor: CIVIC_TOKENS.ink,
                gap: 12,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View
                  style={{
                    width: 48,
                    height: 48,
                    backgroundColor: '#dcfce7',
                    borderWidth: 1.5,
                    borderColor: '#15803d',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ShieldCheck size={28} color="#15803d" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 16, color: CIVIC_TOKENS.ink }}>
                    {user?.displayName || 'Accredited Citizen'}
                  </Text>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                    {user?.email || 'citizen@jurisdiction.gov'}
                  </Text>
                </View>
              </View>

              <View style={{ borderTopWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle, paddingTop: 12, gap: 6 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                    ELECTOR SERIAL ID:
                  </Text>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.ink, fontWeight: 'bold' }}>
                    #{userUid.substring(0, 12).toUpperCase()}
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                    PUBLIC KEY FINGERPRINT:
                  </Text>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.civicBlue }}>
                    {displayHash}...
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                    SECURITY ACCREDITATION:
                  </Text>
                  <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 10, color: CIVIC_TOKENS.civicGreen }}>
                    LEVEL 3 (FIPS 140-3)
                  </Text>
                </View>
              </View>
            </View>

            <BrutalistButton
              variant="primary"
              size="lg"
              fullWidth
              onPress={() => navigation.navigate('ElectionsList')}
              icon={<ArrowRight size={18} color={CIVIC_TOKENS.paper} />}
            >
              BROWSE ACTIVE JURISDICTION BALLOTS
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
