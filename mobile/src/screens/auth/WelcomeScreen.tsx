import React from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowRight, KeyRound, Cpu } from 'lucide-react-native';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20, flexGrow: 1, justifyContent: 'space-between' }}>
        <View>
          {/* Header Badge */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <StatusStamp status="verified" label="SOVEREIGN CIVIC ENCLAVE" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              PROTOCOL V2.4
            </Text>
          </View>

          {/* Hero Typography */}
          <Text
            style={{
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 32,
              lineHeight: 36,
              color: CIVIC_TOKENS.ink,
              textTransform: 'uppercase',
              marginBottom: 12,
            }}
          >
            VOTEKINETIC
          </Text>
          <Text
            style={{
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 18,
              lineHeight: 22,
              color: CIVIC_TOKENS.civicBlue,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Zero-Knowledge Sovereign Democratic Infrastructure
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 14,
              lineHeight: 20,
              color: CIVIC_TOKENS.inkSecondary,
              marginBottom: 24,
            }}
          >
            Cryptographically sealed ballots, blinded token issuance, and mathematical tally verification for enterprise, municipal, and institutional elections.
          </Text>

          {/* Value Pillars */}
          <View style={{ gap: 12, marginBottom: 24 }}>
            <CivicCard headerPrefix="// CRYPTOGRAPHIC PRIVACY" title="BLINDED VOTING TOKENS" shadow="sm">
              <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                <KeyRound size={20} color={CIVIC_TOKENS.ink} />
                <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary, flex: 1 }}>
                  Your ballot selection cannot be correlated with your identity at any stage of transmission.
                </Text>
              </View>
            </CivicCard>

            <CivicCard headerPrefix="// INTEGRITY ASSURANCE" title="MATHEMATICAL TALLY AUDITS" shadow="sm">
              <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                <Cpu size={20} color={CIVIC_TOKENS.ink} />
                <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary, flex: 1 }}>
                  RSA-2048 encrypted votes with SHA-256 digital receipts verifiable against the public election ledger.
                </Text>
              </View>
            </CivicCard>
          </View>
        </View>

        {/* Action Controls */}
        <View style={{ gap: 12, marginTop: 16 }}>
          <BrutalistButton
            variant="primary"
            size="lg"
            fullWidth
            onPress={() => navigation.navigate('Login')}
            icon={<ArrowRight size={18} color={CIVIC_TOKENS.paper} />}
          >
            SIGN IN TO ACCREDITED ACCOUNT
          </BrutalistButton>

          <BrutalistButton
            variant="outline"
            size="lg"
            fullWidth
            onPress={() => navigation.navigate('SignUp')}
          >
            REGISTER NEW CITIZEN IDENTITY
          </BrutalistButton>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
