import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, SafeAreaView, Alert, Image } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, UserPlus } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const AddCandidateScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { user } = useAuth();

  const [fullName, setFullName] = useState('');
  const [party, setParty] = useState('');
  const [position, setPosition] = useState('');
  const [bio, setBio] = useState('');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!fullName.trim()) {
      Alert.alert('Required Field', 'Please enter candidate full certified name.');
      return;
    }
    if (!party.trim()) {
      Alert.alert('Required Field', 'Please enter candidate party / civic affiliation.');
      return;
    }
    if (!user || !electionId) {
      Alert.alert('Error', 'Missing active election docket identification.');
      return;
    }

    setSubmitting(true);
    try {
      const fullBio = `${party ? `[${party}] ` : ''}${position ? `(${position}) ` : ''}${bio}`;
      await electionApi.addCandidate(user, electionId, {
        name: fullName.trim(),
        bio: fullBio.trim(),
        imageUrl: imageUrl.trim() || undefined,
      });

      Alert.alert('Success', 'Candidate officially enrolled onto the ballot slate.', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (err: any) {
      Alert.alert('Enrollment Error', err?.error || err?.message || 'Failed to register candidate.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Navigation Bar */}
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.goBack()}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO CANDIDATE SLATE
          </BrutalistButton>
        </View>

        {/* Title Header */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="active" label="ENROLLMENT OPEN" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              DOCKET #{electionId ? electionId.substring(0, 8) : 'ACTIVE'}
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
            REGISTER CANDIDATE
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Inscribe a new candidate onto the official electoral ballot slate with accredited biographical details.
          </Text>
        </View>

        {/* Form Card */}
        <CivicCard
          headerPrefix="// NOMINATION ENROLLMENT"
          title="CANDIDATE DOSSIER"
          shadow="md"
        >
          <View style={{ gap: 16 }}>
            {/* Portrait Preview & URL */}
            <View
              style={{
                borderWidth: 2,
                borderColor: CIVIC_TOKENS.ink,
                padding: 12,
                backgroundColor: CIVIC_TOKENS.paper,
                gap: 10,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                {imageUrl ? (
                  <Image
                    source={{ uri: imageUrl }}
                    style={{ width: 64, height: 64, borderWidth: 2, borderColor: CIVIC_TOKENS.ink }}
                  />
                ) : null}
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: 'SpaceMono_700Bold', fontSize: 11, color: CIVIC_TOKENS.ink, textTransform: 'uppercase', marginBottom: 4 }}>
                    PORTRAIT PREVIEW
                  </Text>
                  <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkSecondary }}>
                    Resolution: Standard 1:1 Headshot
                  </Text>
                </View>
              </View>

              <Text style={{ fontFamily: 'SpaceMono_700Bold', fontSize: 11, color: CIVIC_TOKENS.ink, textTransform: 'uppercase' }}>
                Photo Portrait URL
              </Text>
              <TextInput
                value={imageUrl}
                onChangeText={setImageUrl}
                placeholder="https://..."
                placeholderTextColor={CIVIC_TOKENS.inkMuted}
                autoCapitalize="none"
                style={{
                  borderWidth: 1.5,
                  borderColor: CIVIC_TOKENS.ink,
                  backgroundColor: CIVIC_TOKENS.canvas,
                  padding: 10,
                  fontFamily: 'SpaceMono_400Regular',
                  fontSize: 12,
                  color: CIVIC_TOKENS.ink,
                }}
              />
            </View>

            {/* Candidate Name */}
            <View style={{ gap: 6 }}>
              <Text style={{ fontFamily: 'SpaceMono_700Bold', fontSize: 11, color: CIVIC_TOKENS.ink, textTransform: 'uppercase' }}>
                Full Certified Name *
              </Text>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="e.g. Dr. Julian Thorne"
                placeholderTextColor={CIVIC_TOKENS.inkMuted}
                style={{
                  borderWidth: 2,
                  borderColor: CIVIC_TOKENS.ink,
                  backgroundColor: CIVIC_TOKENS.canvas,
                  padding: 12,
                  fontFamily: 'SpaceGrotesk_700Bold',
                  fontSize: 14,
                  color: CIVIC_TOKENS.ink,
                }}
              />
            </View>

            {/* Party Affiliation */}
            <View style={{ gap: 6 }}>
              <Text style={{ fontFamily: 'SpaceMono_700Bold', fontSize: 11, color: CIVIC_TOKENS.ink, textTransform: 'uppercase' }}>
                Party / Civic Affiliation *
              </Text>
              <TextInput
                value={party}
                onChangeText={setParty}
                placeholder="e.g. Progressive Alliance"
                placeholderTextColor={CIVIC_TOKENS.inkMuted}
                style={{
                  borderWidth: 2,
                  borderColor: CIVIC_TOKENS.ink,
                  backgroundColor: CIVIC_TOKENS.canvas,
                  padding: 12,
                  fontFamily: 'SpaceMono_400Regular',
                  fontSize: 13,
                  color: CIVIC_TOKENS.ink,
                }}
              />
            </View>

            {/* Contested Position */}
            <View style={{ gap: 6 }}>
              <Text style={{ fontFamily: 'SpaceMono_700Bold', fontSize: 11, color: CIVIC_TOKENS.ink, textTransform: 'uppercase' }}>
                Contested Office / Seat
              </Text>
              <TextInput
                value={position}
                onChangeText={setPosition}
                placeholder="e.g. Municipal Councillor - Ward 04"
                placeholderTextColor={CIVIC_TOKENS.inkMuted}
                style={{
                  borderWidth: 2,
                  borderColor: CIVIC_TOKENS.ink,
                  backgroundColor: CIVIC_TOKENS.canvas,
                  padding: 12,
                  fontFamily: 'SpaceMono_400Regular',
                  fontSize: 13,
                  color: CIVIC_TOKENS.ink,
                }}
              />
            </View>

            {/* Bio / Platform */}
            <View style={{ gap: 6 }}>
              <Text style={{ fontFamily: 'SpaceMono_700Bold', fontSize: 11, color: CIVIC_TOKENS.ink, textTransform: 'uppercase' }}>
                Official Platform Manifesto / Summary
              </Text>
              <TextInput
                value={bio}
                onChangeText={setBio}
                placeholder="Key legislative priorities, community pledges, and background accreditation..."
                placeholderTextColor={CIVIC_TOKENS.inkMuted}
                multiline
                numberOfLines={4}
                style={{
                  borderWidth: 2,
                  borderColor: CIVIC_TOKENS.ink,
                  backgroundColor: CIVIC_TOKENS.canvas,
                  padding: 12,
                  fontFamily: 'PlusJakartaSans_400Regular',
                  fontSize: 13,
                  color: CIVIC_TOKENS.ink,
                  minHeight: 100,
                  textAlignVertical: 'top',
                }}
              />
            </View>

            {/* Submit Button */}
            <View style={{ gap: 10, paddingTop: 10 }}>
              <BrutalistButton
                variant="primary"
                size="lg"
                fullWidth
                onPress={handleSubmit}
                loading={submitting}
                icon={<UserPlus size={18} color={CIVIC_TOKENS.paper} />}
              >
                ENROLL CANDIDATE TO BALLOT
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onPress={() => navigation.goBack()}
              >
                CANCEL
              </BrutalistButton>
            </View>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
