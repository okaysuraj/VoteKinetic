import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, CommonActions } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';

import { CivicCard } from '../../components/ui/CivicCard';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const VoteReceiptScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const [copied, setCopied] = useState(false);

  const { electionId, title, electionTitle, candidate, receiptId, receiptHash } = route.params || {};
  const activeReceipt = receiptHash || receiptId || 'VK-SEALED-PROOF-0x7F9B';
  const activeTitle = electionTitle || title || 'Certified Democratic Ballot';

  const copyToClipboard = async () => {
    if (activeReceipt) {
      await Clipboard.setStringAsync(activeReceipt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReturnHome = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'VoterDashboard' }],
      })
    );
  };

  const handleTraceVerification = () => {
    navigation.navigate('VoteLifecycleTraceAnonymous', { receipt: activeReceipt });
  };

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
          BALLOT SEALED & RECORDED
        </Text>
        <StatusStamp status="verified" label="BLOCK CONFIRMED" size="sm" />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 60 }}>
        {/* Success Banner */}
        <CivicCard
          headerPrefix="// CONSENSUS CONFIRMATION"
          title="BALLOT SUCCESSFULLY ANCHORED"
          style={{ marginBottom: 16, borderLeftWidth: 6, borderLeftColor: CIVIC_TOKENS.civicGreen }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 8, gap: 6 }}>
            <StatusStamp status="verified" label="HOMOMORPHICALLY SEALED" />
            <StatusStamp status="live" label="LEDGER ANCHORED" />
          </View>
          <Text
            style={{
              fontFamily: 'SpaceGrotesk',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Your ballot for <Text style={{ fontFamily: 'SpaceGrotesk-Bold', color: CIVIC_TOKENS.ink }}>{activeTitle}</Text> has been cryptographically blinded, verified, and sealed to the immutable election ledger.
          </Text>
        </CivicCard>

        {/* Cryptographic Receipt Identifier */}
        <CivicCard
          headerPrefix="// AUDIT TELEMETRY"
          title="IMMUTABLE RECEIPT HASH"
          style={{ marginBottom: 16 }}
        >
          <Text
            style={{
              fontFamily: 'SpaceGrotesk',
              fontSize: 12,
              color: CIVIC_TOKENS.inkSecondary,
              marginBottom: 10,
            }}
          >
            Save this unique cryptographic nullifier receipt. It serves as mathematical proof that your vote is included in the final tally without ever revealing your private selection.
          </Text>

          <View
            style={{
              backgroundColor: CIVIC_TOKENS.paper,
              borderWidth: 2,
              borderColor: CIVIC_TOKENS.ink,
              padding: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <Text
              style={{
                fontFamily: 'SpaceMono',
                fontSize: 11,
                color: CIVIC_TOKENS.ink,
                flex: 1,
              }}
              numberOfLines={2}
            >
              {activeReceipt}
            </Text>
            <TouchableOpacity
              onPress={copyToClipboard}
              style={{
                padding: 8,
                backgroundColor: CIVIC_TOKENS.ink,
                marginLeft: 10,
              }}
            >
              <Text
                style={{
                  fontFamily: 'SpaceMono',
                  fontSize: 10,
                  color: CIVIC_TOKENS.paper,
                  fontWeight: 'bold',
                }}
              >
                {copied ? 'COPIED' : 'COPY'}
              </Text>
            </TouchableOpacity>
          </View>

          <BrutalistButton
            variant="outline"
            size="sm"
            onPress={handleTraceVerification}
          >
            TRACE ANONYMOUS LIFECYCLE PROOF →
          </BrutalistButton>
        </CivicCard>

        {/* Candidate Recorded Summary (if available) */}
        {candidate ? (
          <CivicCard
            headerPrefix="// LOCAL DEVICE RECORD"
            title="CAST SELECTION SUMMARY"
            style={{ marginBottom: 16 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: CIVIC_TOKENS.ink,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12,
                }}
              >
                <Text
                  style={{
                    fontFamily: 'SpaceMono',
                    color: CIVIC_TOKENS.paper,
                    fontWeight: 'bold',
                    fontSize: 16,
                  }}
                >
                  {candidate?.name?.charAt(0) || 'V'}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'SpaceGrotesk-Bold', fontSize: 15, color: CIVIC_TOKENS.ink }}>
                  {candidate?.name || 'Accredited Candidate'}
                </Text>
                {candidate?.party ? (
                  <Text style={{ fontFamily: 'SpaceMono', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                    // {candidate.party}
                  </Text>
                ) : null}
              </View>
            </View>
          </CivicCard>
        ) : null}

        {/* Home Navigation Button */}
        <View style={{ marginTop: 8 }}>
          <BrutalistButton
            variant="primary"
            size="lg"
            onPress={handleReturnHome}
          >
            RETURN TO CIVIC DASHBOARD
          </BrutalistButton>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
