
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { ShieldCheck, ArrowLeft, ArrowRight } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const IdentityVerifiedScreen = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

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
            <StatusStamp status="verified" label="IDENTITY ACCREDITED" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              SECURITY: FIPS 140-3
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
            IDENTITY VERIFIED
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Your government ID credential and biometric keycard have been cryptographically matched and certified on the sovereign ledger.
          </Text>
        </View>

        <CivicCard headerPrefix="// CREDENTIAL VOUCHER" title="LINKED ELECTOR DOSSIER" shadow="lg">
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

              <View style={{ borderTopWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle, paddingTop: 12, gap: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                    ACCOUNT IDENTITY:
                  </Text>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.ink, fontWeight: 'bold' }}>
                    {user?.email || 'VOTER ACCOUNT'}
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                    JURISDICTION CLEARANCE:
                  </Text>
                  <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 10, color: CIVIC_TOKENS.civicGreen }}>
                    LEVEL 3 ACCREDITED
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                    TIMESTAMP OF RECORD:
                  </Text>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.ink }}>
                    {new Date().toLocaleDateString()}
                  </Text>
                </View>
              </View>
            </View>

            <BrutalistButton
              variant="primary"
              size="lg"
              fullWidth
              onPress={() => navigation.navigate('VoterDashboard')}
              icon={<ArrowRight size={18} color={CIVIC_TOKENS.paper} />}
            >
              CONTINUE TO PRECINCT DASHBOARD
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
