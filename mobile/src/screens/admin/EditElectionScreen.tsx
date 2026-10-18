import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, Save } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const EditElectionScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('ACTIVE');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user && electionId) {
      electionApi.getById(user, electionId)
        .then(res => {
          const e = res.election;
          setTitle(e.title || '');
          setDescription(e.description || '');
          setStatus(e.status || 'ACTIVE');
        })
        .catch(err => console.error('Failed to load election details', err))
        .finally(() => setLoading(false));
    }
  }, [user, electionId]);

  const handleSave = async () => {
    if (!title.trim() || !user || !electionId) return;
    setSubmitting(true);
    setError('');
    try {
      await electionApi.update(user, electionId, {
        title: title.trim(),
        description: description.trim(),
      });
      await electionApi.updateStatus(user, electionId, status);

      Alert.alert('Docket Updated', 'Election parameters updated successfully.', [
        { text: 'OK', onPress: () => navigation.navigate('ElectionAdminDashboard') }
      ]);
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to update election.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
        <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkMuted, marginTop: 12 }}>
          RETRIEVING DOCKET PARAMETERS...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.navigate('ElectionAdminDashboard')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO ADMIN CONSOLE
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="live" label="DOCKET CONFIGURATION" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              MODIFICATION MODE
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
            EDIT ELECTION PARAMETERS
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Revise descriptive headers and operational lifecycle status for this active ballot docket.
          </Text>
        </View>

        <CivicCard headerPrefix="// DOCKET CONFIG" title="ELECTORAL PARAMETERS" shadow="md">
          <View style={{ gap: 16 }}>
            {error ? (
              <View style={{ padding: 10, backgroundColor: '#fef2f2', borderWidth: 1, borderColor: '#ef4444' }}>
                <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: '#b91c1c' }}>
                  {error}
                </Text>
              </View>
            ) : null}

            <BrutalistInput
              label="ELECTION TITLE"
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. 2026 Sovereign Council"
            />

            <BrutalistInput
              label="BALLOT DESCRIPTION"
              value={description}
              onChangeText={setDescription}
              placeholder="Enter official referendum/council instructions..."
              multiline
              numberOfLines={3}
            />

            {/* Status Selector */}
            <View>
              <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted, textTransform: 'uppercase', marginBottom: 6 }}>
                LIFECYCLE STATUS
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {['PENDING', 'ACTIVE', 'CLOSED'].map((st) => (
                  <TouchableOpacity
                    key={st}
                    onPress={() => setStatus(st)}
                    style={{
                      flex: 1,
                      paddingVertical: 10,
                      alignItems: 'center',
                      borderWidth: 2,
                      borderColor: CIVIC_TOKENS.ink,
                      backgroundColor: status === st ? CIVIC_TOKENS.ink : CIVIC_TOKENS.canvas,
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: 'SpaceGrotesk_700Bold',
                        fontSize: 11,
                        color: status === st ? CIVIC_TOKENS.paper : CIVIC_TOKENS.ink,
                      }}
                    >
                      {st}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <BrutalistButton
              variant="primary"
              size="lg"
              fullWidth
              onPress={handleSave}
              disabled={submitting}
              icon={<Save size={16} color={CIVIC_TOKENS.paper} />}
            >
              {submitting ? 'COMMITTING CHANGES...' : 'SAVE DOCKET CHANGES'}
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
