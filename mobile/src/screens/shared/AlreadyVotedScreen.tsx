import React from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { CheckCircle2, Receipt, ArrowLeft, ShieldCheck } from 'lucide-react-native';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const AlreadyVotedScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Header Title Banner */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="verified" label="BALLOT ANCHORED" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted, textTransform: 'uppercase' }}>
              LEDGER STATE: COMMITTED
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
            BALLOT ALREADY CAST
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Your cryptographic vote commitment has already been signed and committed into the sovereign Merkle tree.
          </Text>
        </View>

        {/* Civic Card */}
        <CivicCard
          headerPrefix="// PARTICIPATION RECORD"
          title="DUPLICATE VOTE SAFEGUARD"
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
                  backgroundColor: '#D1FAE5',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CheckCircle2 size={28} color="#065F46" />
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
                  Single Vote Rule Enforced
                </Text>
                <Text
                  style={{
                    fontFamily: 'SpaceMono_400Regular',
                    fontSize: 11,
                    color: CIVIC_TOKENS.inkMuted,
                  }}
                >
                  BLOCK HEIGHT: #84,912 // QUORUM CONFIRMED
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
              <ShieldCheck size={16} color={CIVIC_TOKENS.civicBlue} style={{ marginTop: 2 }} />
              <Text
                style={{
                  flex: 1,
                  fontFamily: 'SpaceMono_400Regular',
                  fontSize: 11,
                  color: CIVIC_TOKENS.inkSecondary,
                  lineHeight: 16,
                }}
              >
                Democratic consensus protocols strictly mandate one elector, one ballot. Your proof cannot be amended, overwritten, or re-cast.
              </Text>
            </View>

            <View style={{ gap: 12, paddingTop: 8 }}>
              <BrutalistButton
                variant="primary"
                size="md"
                fullWidth
                onPress={() => navigation.navigate('ResultVerificationInfo')}
                icon={<Receipt size={16} color={CIVIC_TOKENS.paper} />}
              >
                VERIFY CRYPTOGRAPHIC RECEIPT
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onPress={() => navigation.navigate('VoterDashboard')}
                icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
              >
                RETURN TO DASHBOARD
              </BrutalistButton>
            </View>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
