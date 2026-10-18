import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, Check } from 'lucide-react-native';
import { useElection } from '../../hooks/useElections';
import { CivicCard } from '../../components/ui/CivicCard';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const BallotScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { election, loading, error, refresh } = useElection(electionId);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);

  useEffect(() => {
    if (election && election.type === 'RANKED') {
      navigation.replace('RankedChoiceBallot', { electionId: election.id });
    }
  }, [election]);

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
          // Loading Secure Ballot Enclave...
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
        <CivicCard headerPrefix="// ERROR" title="BALLOT UNAVAILABLE">
          <Text
            style={{
              fontFamily: 'SpaceGrotesk',
              color: CIVIC_TOKENS.civicRed,
              marginBottom: 16,
              fontSize: 13,
            }}
          >
            {error || 'Unable to retrieve cryptographic election descriptor.'}
          </Text>
          <BrutalistButton variant="primary" onPress={() => refresh()}>
            RETRY CONNECTION
          </BrutalistButton>
        </CivicCard>
      </SafeAreaView>
    );
  }

  const candidates = election.candidates || [];

  const handleReview = () => {
    if (!selectedCandidate) {
      Alert.alert('No Candidate Selected', 'You must select a candidate on the ballot to proceed.');
      return;
    }

    navigation.navigate('VoteReview', {
      electionId: election.id,
      candidateId: selectedCandidate.id,
      title: election.title,
      publicKey: election.publicKey,
      candidate: selectedCandidate,
    });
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
            EXIT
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
          OFFICIAL BALLOT
        </Text>
        <StatusStamp status="live" label="ENCRYPTED" size="sm" />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 60 }}>
        {/* Election Metadata Card */}
        <CivicCard
          headerPrefix="// BALLOT INSTRUCTIONS"
          title={election.title.toUpperCase()}
          style={{ marginBottom: 16 }}
        >
          <View style={{ flexDirection: 'row', gap: 6, marginVertical: 8 }}>
            <StatusStamp
              status="verified"
              label={election.type ? `${election.type.replace('_', ' ')}` : 'SINGLE CHOICE'}
            />
            <StatusStamp
              status="mono"
              label={`${candidates.length} CANDIDATES`}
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
            Select exactly one candidate below. Once submitted, your ballot will be encrypted
            client-side using the election public key (RSA-4096) before transmission to the ledger.
          </Text>
        </CivicCard>

        {/* Candidate List */}
        <Text
          style={{
            fontFamily: 'SpaceMono',
            fontSize: 11,
            color: CIVIC_TOKENS.inkMuted,
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          // ACCREDITED CANDIDATES
        </Text>

        {candidates.length === 0 ? (
          <CivicCard headerPrefix="// NOTICE" title="NO REGISTERED CANDIDATES">
            <Text
              style={{
                fontFamily: 'SpaceGrotesk',
                fontSize: 13,
                color: CIVIC_TOKENS.inkMuted,
                paddingVertical: 12,
              }}
            >
              There are currently no candidates registered for this ballot.
            </Text>
          </CivicCard>
        ) : (
          candidates.map((candidate: any, _index: number) => {
            const isSelected = selectedCandidate?.id === candidate.id;
            return (
              <TouchableOpacity
                key={candidate.id}
                onPress={() => setSelectedCandidate(candidate)}
                activeOpacity={0.8}
                style={{
                  backgroundColor: isSelected ? '#F8F9FA' : CIVIC_TOKENS.paper,
                  borderWidth: 2,
                  borderColor: isSelected ? CIVIC_TOKENS.civicBlue : CIVIC_TOKENS.ink,
                  borderLeftWidth: isSelected ? 6 : 2,
                  borderLeftColor: isSelected ? CIVIC_TOKENS.civicBlue : CIVIC_TOKENS.ink,
                  padding: 16,
                  marginBottom: 12,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  {/* Candidate Avatar or Index Badge */}
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      backgroundColor: isSelected ? CIVIC_TOKENS.civicBlue : CIVIC_TOKENS.ink,
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginRight: 14,
                    }}
                  >
                    {candidate.imageUrl ? (
                      <Image
                        source={{ uri: candidate.imageUrl }}
                        style={{ width: '100%', height: '100%' }}
                      />
                    ) : (
                      <Text
                        style={{
                          fontFamily: 'SpaceMono',
                          fontSize: 14,
                          fontWeight: 'bold',
                          color: CIVIC_TOKENS.paper,
                        }}
                      >
                        {candidate.name.charAt(0)}
                      </Text>
                    )}
                  </View>

                  {/* Candidate Info */}
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        fontFamily: 'SpaceGrotesk-Bold',
                        fontSize: 16,
                        color: CIVIC_TOKENS.ink,
                        textTransform: 'uppercase',
                      }}
                    >
                      {candidate.name}
                    </Text>
                    {candidate.party ? (
                      <Text
                        style={{
                          fontFamily: 'SpaceMono',
                          fontSize: 11,
                          color: CIVIC_TOKENS.inkMuted,
                          marginTop: 2,
                          textTransform: 'uppercase',
                        }}
                      >
                        // {candidate.party}
                      </Text>
                    ) : null}
                    {candidate.bio ? (
                      <Text
                        style={{
                          fontFamily: 'SpaceGrotesk',
                          fontSize: 12,
                          color: CIVIC_TOKENS.inkSecondary,
                          marginTop: 4,
                          lineHeight: 16,
                        }}
                        numberOfLines={2}
                      >
                        {candidate.bio}
                      </Text>
                    ) : null}
                  </View>

                  {/* Selection Indicator Checkbox */}
                  <View
                    style={{
                      width: 26,
                      height: 26,
                      borderWidth: 2,
                      borderColor: isSelected ? CIVIC_TOKENS.civicBlue : CIVIC_TOKENS.ink,
                      backgroundColor: isSelected ? CIVIC_TOKENS.civicBlue : CIVIC_TOKENS.paper,
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginLeft: 12,
                    }}
                  >
                    {isSelected && <Check size={16} color="#FFFFFF" strokeWidth={3} />}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}

        {/* Review Selection Action Button */}
        <View style={{ marginTop: 12 }}>
          <BrutalistButton
            variant="primary"
            size="lg"
            onPress={handleReview}
            disabled={!selectedCandidate}
          >
            REVIEW & ENCRYPT SELECTION →
          </BrutalistButton>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
