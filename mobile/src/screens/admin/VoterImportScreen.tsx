import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, Alert, ActivityIndicator, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, UploadCloud, UserPlus } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { electionApi } from '../../api/elections';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const VoterImportScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId: routeElectionId } = route.params || {};
  const { user } = useAuth();

  const [elections, setElections] = useState<any[]>([]);
  const [selectedElectionId, setSelectedElectionId] = useState<string>(routeElectionId || '');
  const [loadingElections, setLoadingElections] = useState(true);

  // Tab: 'bulk' | 'single'
  const [activeTab, setActiveTab] = useState<'bulk' | 'single'>('bulk');
  const [singleEmail, setSingleEmail] = useState('');
  const [csvContent, setCsvContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    electionApi
      .listAll(user)
      .then((res) => {
        const list = res.elections || [];
        setElections(list);
        if (!selectedElectionId && list.length > 0) {
          setSelectedElectionId(list[0].id);
        }
      })
      .catch((err) => console.error('Failed to load elections', err))
      .finally(() => setLoadingElections(false));
  }, [user]);

  const handleSingleAdd = async () => {
    if (!singleEmail.trim() || !selectedElectionId || !user) {
      setError('Please provide a valid elector email address and select an election.');
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      await adminApi.addVoter(user, selectedElectionId, singleEmail.trim().toLowerCase());
      setSingleEmail('');
      Alert.alert('Elector Accredited', `Voter ${singleEmail.trim()} successfully registered.`);
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to enroll elector.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBulkImport = async () => {
    if (!csvContent.trim() || !selectedElectionId || !user) {
      setError('Please paste CSV contents with elector emails.');
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      await adminApi.importVoters(user, selectedElectionId, csvContent.trim());
      setCsvContent('');
      Alert.alert('Batch Ingestion Completed', 'The elector roster was processed and credited on the ledger.');
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to process CSV roster.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedElection = elections.find((e) => e.id === selectedElectionId);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Navigation back */}
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.navigate('VoterRegistry')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO REGISTRY
          </BrutalistButton>
        </View>

        {/* Header Banner */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="verified" label="ELECTOR ACCREDITATION" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              ROSTER INGESTION ENGINE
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
            IMPORT ELECTORS
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Enroll verified voter emails into sovereign election dockets to issue cryptographic keycard permissions.
          </Text>
        </View>

        {/* Election Selector Card */}
        <CivicCard headerPrefix="// DOCKET SELECTION" title="TARGET ELECTION DOCKET" shadow="sm">
          <View style={{ gap: 12 }}>
            {loadingElections ? (
              <ActivityIndicator size="small" color={CIVIC_TOKENS.ink} />
            ) : (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
                {elections.map((el) => {
                  const isSelected = el.id === selectedElectionId;
                  return (
                    <TouchableOpacity
                      key={el.id}
                      onPress={() => setSelectedElectionId(el.id)}
                      style={{
                        paddingVertical: 10,
                        paddingHorizontal: 14,
                        borderWidth: 2,
                        borderColor: CIVIC_TOKENS.ink,
                        backgroundColor: isSelected ? CIVIC_TOKENS.ink : CIVIC_TOKENS.paper,
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: 'SpaceGrotesk_700Bold',
                          fontSize: 12,
                          color: isSelected ? CIVIC_TOKENS.paper : CIVIC_TOKENS.ink,
                          textTransform: 'uppercase',
                        }}
                      >
                        {el.title}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            )}

            {selectedElection && (
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle, paddingTop: 8 }}>
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
                  SELECTED DOCKET:
                </Text>
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.ink, fontWeight: 'bold' }}>
                  #{selectedElection.id.slice(0, 10).toUpperCase()}
                </Text>
              </View>
            )}
          </View>
        </CivicCard>

        {/* Mode Selector Tabs */}
        <View style={{ flexDirection: 'row', marginVertical: 16, gap: 10 }}>
          <TouchableOpacity
            onPress={() => { setActiveTab('bulk'); setError(''); }}
            style={{
              flex: 1,
              paddingVertical: 12,
              borderWidth: 2,
              borderColor: CIVIC_TOKENS.ink,
              backgroundColor: activeTab === 'bulk' ? CIVIC_TOKENS.ink : CIVIC_TOKENS.paper,
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontFamily: 'SpaceGrotesk_700Bold',
                fontSize: 12,
                color: activeTab === 'bulk' ? CIVIC_TOKENS.paper : CIVIC_TOKENS.ink,
                textTransform: 'uppercase',
              }}
            >
              CSV BATCH INGESTION
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => { setActiveTab('single'); setError(''); }}
            style={{
              flex: 1,
              paddingVertical: 12,
              borderWidth: 2,
              borderColor: CIVIC_TOKENS.ink,
              backgroundColor: activeTab === 'single' ? CIVIC_TOKENS.ink : CIVIC_TOKENS.paper,
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontFamily: 'SpaceGrotesk_700Bold',
                fontSize: 12,
                color: activeTab === 'single' ? CIVIC_TOKENS.paper : CIVIC_TOKENS.ink,
                textTransform: 'uppercase',
              }}
            >
              MANUAL SINGLE ELECTOR
            </Text>
          </TouchableOpacity>
        </View>

        {/* Error Callout */}
        {error ? (
          <View style={{ padding: 12, backgroundColor: '#fef2f2', borderWidth: 2, borderColor: '#ef4444', marginBottom: 16 }}>
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#b91c1c' }}>{error}</Text>
          </View>
        ) : null}

        {/* Ingestion Content */}
        {activeTab === 'bulk' ? (
          <CivicCard headerPrefix="// CSV ROSTER INGEST" title="PASTE CSV VOTER DATA" shadow="md">
            <View style={{ gap: 14 }}>
              <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary }}>
                Paste comma-separated or newline-separated elector email addresses. Format: email, name (optional).
              </Text>

              <View style={{ borderWidth: 2, borderColor: CIVIC_TOKENS.ink, backgroundColor: CIVIC_TOKENS.paper, padding: 10 }}>
                <TextInput
                  multiline
                  numberOfLines={8}
                  value={csvContent}
                  onChangeText={setCsvContent}
                  placeholder={`voter1@jurisdiction.gov\nvoter2@jurisdiction.gov\nvoter3@jurisdiction.gov`}
                  style={{
                    fontFamily: 'SpaceMono_400Regular',
                    fontSize: 12,
                    color: CIVIC_TOKENS.ink,
                    minHeight: 140,
                    textAlignVertical: 'top',
                  }}
                />
              </View>

              <BrutalistButton
                variant="primary"
                size="md"
                fullWidth
                onPress={handleBulkImport}
                disabled={isSubmitting}
                icon={<UploadCloud size={16} color={CIVIC_TOKENS.paper} />}
              >
                {isSubmitting ? 'INGESTING ROSTER ONTO LEDGER...' : 'COMMIT BATCH TO REGISTRY'}
              </BrutalistButton>
            </View>
          </CivicCard>
        ) : (
          <CivicCard headerPrefix="// INDIVIDUAL ACCREDITATION" title="ADD SINGLE ELECTOR" shadow="md">
            <View style={{ gap: 14 }}>
              <BrutalistInput
                label="ELECTOR EMAIL ADDRESS"
                value={singleEmail}
                onChangeText={setSingleEmail}
                placeholder="citizen@jurisdiction.gov"
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <BrutalistButton
                variant="primary"
                size="md"
                fullWidth
                onPress={handleSingleAdd}
                disabled={isSubmitting}
                icon={<UserPlus size={16} color={CIVIC_TOKENS.paper} />}
              >
                {isSubmitting ? 'ACCREDITING ELECTOR...' : 'ACCREDIT SINGLE VOTER'}
              </BrutalistButton>
            </View>
          </CivicCard>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
