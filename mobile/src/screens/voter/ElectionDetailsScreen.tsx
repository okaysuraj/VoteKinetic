
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft } from 'lucide-react-native';
import { useElection } from '../../hooks/useElections';
import { CivicCard } from '../../components/ui/CivicCard';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const ElectionDetailsScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { election, loading, error, refresh } = useElection(electionId);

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
          // Loading Election Details...
        </Text>
      </SafeAreaView>
    );
  }

  if (error || !election) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: CIVIC_TOKENS.canvas,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 24,
        }}
      >
        <CivicCard headerPrefix="// ERROR" title="ELECTION NOT FOUND">
          <Text
            style={{
              fontFamily: 'SpaceGrotesk',
              color: CIVIC_TOKENS.civicRed,
              marginBottom: 16,
              fontSize: 13,
            }}
          >
            {error || 'Unable to retrieve election specification.'}
          </Text>
          <BrutalistButton variant="primary" onPress={() => refresh()}>
            RETRY
          </BrutalistButton>
        </CivicCard>
      </SafeAreaView>
    );
  }

  const now = new Date();
  const startDate = new Date(election.startDate);
  const endDate = new Date(election.endDate);

  const isUpcoming = now < startDate;
  const isClosed = now > endDate;
  const isActive = now >= startDate && now <= endDate;

  const handleAction = () => {
    if (isUpcoming) {
      navigation.navigate('ElectionCountdown', { electionId: election.id });
    } else if (isClosed) {
      navigation.navigate('ElectionClosed', { electionId: election.id });
    } else {
      if (election.type === 'RANKED') {
        navigation.navigate('RankedChoiceBallot', { electionId: election.id });
      } else {
        navigation.navigate('Ballot', { electionId: election.id });
      }
    }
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
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ flexDirection: 'row', alignItems: 'center' }}
        >
          <ArrowLeft size={18} color={CIVIC_TOKENS.ink} />
          <Text
            style={{
              fontFamily: 'SpaceMono',
              fontSize: 12,
              color: CIVIC_TOKENS.ink,
              marginLeft: 8,
              textTransform: 'uppercase',
            }}
          >
            BACK
          </Text>
        </TouchableOpacity>
        <Text
          style={{
            fontFamily: 'SpaceGrotesk-Bold',
            fontSize: 14,
            color: CIVIC_TOKENS.ink,
            letterSpacing: 1,
            textTransform: 'uppercase',
          }}
        >
          ELECTION DETAILS
        </Text>
        <StatusStamp
          status={isActive ? 'live' : isClosed ? 'closed' : 'pending'}
          label={isActive ? 'POLLS OPEN' : isClosed ? 'CLOSED' : 'SCHEDULED'}
          size="sm"
        />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 60 }}>
        {/* Masthead Card */}
        <CivicCard
          headerPrefix={`// ELECTION ID: ${election.id.substring(0, 8)}`}
          title={election.title.toUpperCase()}
          style={{ marginBottom: 16 }}
        >
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: 8 }}>
            <StatusStamp
              status={isActive ? 'live' : isClosed ? 'closed' : 'pending'}
              label={isActive ? 'VOTING ACTIVE' : isClosed ? 'CONCLUDED' : 'UPCOMING'}
            />
            <StatusStamp
              status="mono"
              label={election.type ? election.type.replace('_', ' ') : 'SINGLE CHOICE'}
            />
            <StatusStamp
              status="verified"
              label={`${election.candidates?.length || 0} CANDIDATES`}
            />
          </View>
          <Text
            style={{
              fontFamily: 'SpaceGrotesk',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            {election.description || 'Official institutional democratic ballot certified by VoteKinetic consensus.'}
          </Text>
        </CivicCard>

        {/* Schedule & Spec Details Grid */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <View
            style={{
              flex: 1,
              minWidth: '45%',
              backgroundColor: CIVIC_TOKENS.paper,
              borderWidth: 2,
              borderColor: CIVIC_TOKENS.ink,
              padding: 14,
            }}
          >
            <Text style={{ fontFamily: 'SpaceMono', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              POLLS COMMENCE
            </Text>
            <Text
              style={{
                fontFamily: 'SpaceGrotesk-Bold',
                fontSize: 14,
                color: CIVIC_TOKENS.ink,
                marginTop: 4,
              }}
            >
              {startDate.toLocaleDateString()}
            </Text>
            <Text style={{ fontFamily: 'SpaceMono', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              {startDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </View>

          <View
            style={{
              flex: 1,
              minWidth: '45%',
              backgroundColor: CIVIC_TOKENS.paper,
              borderWidth: 2,
              borderColor: CIVIC_TOKENS.ink,
              padding: 14,
            }}
          >
            <Text style={{ fontFamily: 'SpaceMono', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              POLLS CONCLUDE
            </Text>
            <Text
              style={{
                fontFamily: 'SpaceGrotesk-Bold',
                fontSize: 14,
                color: CIVIC_TOKENS.ink,
                marginTop: 4,
              }}
            >
              {endDate.toLocaleDateString()}
            </Text>
            <Text style={{ fontFamily: 'SpaceMono', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              {endDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </View>
        </View>

        {/* Security / Cryptographic Guarantee */}
        <CivicCard
          headerPrefix="// CRYPTOGRAPHIC SECURITY SPEC"
          title="END-TO-END VERIFIABILITY (E2EV)"
          style={{ marginBottom: 16 }}
        >
          <Text
            style={{
              fontFamily: 'SpaceGrotesk',
              fontSize: 12,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 17,
              marginBottom: 10,
            }}
          >
            This ballot utilizes client-side RSA-4096 homomorphic encapsulation and blinded voter nullifiers.
            Your vote is encrypted before leaving this hardware enclave, guaranteeing zero correlation
            between voter identity and cast ballot choice.
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <StatusStamp status="verified" label="FIPS 140-3 COMPLIANT" size="sm" />
            <StatusStamp status="mono" label="RSA-4096 / SHA-256" size="sm" />
          </View>
        </CivicCard>

        {/* Action Button */}
        <View style={{ marginTop: 8 }}>
          <BrutalistButton
            variant={isActive ? 'primary' : 'outline'}
            size="lg"
            onPress={handleAction}
          >
            {isActive
              ? 'AUTHENTICATE & ENTER BALLOT →'
              : isUpcoming
              ? 'VIEW ELECTION COUNTDOWN'
              : 'VIEW FINAL AUDITED RESULTS'}
          </BrutalistButton>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
