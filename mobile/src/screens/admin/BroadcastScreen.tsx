import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, Alert, ActivityIndicator, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Send, ArrowLeft } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { broadcastApi } from '../../api/notifications';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const BroadcastScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState<'compose' | 'history'>('compose');
  const [broadcasts, setBroadcasts] = useState<any[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  // Compose state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [urgency, setUrgency] = useState<'standard' | 'high'>('standard');
  const [audience, setAudience] = useState('ALL_ELECTORS');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');

  const fetchHistory = async () => {
    if (!user) return;
    setLoadingHistory(true);
    try {
      const res = await broadcastApi.list(user);
      setBroadcasts(res.broadcasts || []);
    } catch (err) {
      console.error('Failed to fetch broadcasts', err);
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'history') {
      fetchHistory();
    }
  }, [activeTab, user]);

  const handleDispatch = async () => {
    if (!title.trim() || !content.trim() || !user) {
      setError('Please provide notice title and broadcast content.');
      return;
    }
    setIsSending(true);
    setError('');
    try {
      await broadcastApi.create(user, {
        title: title.trim(),
        content: content.trim(),
        type: urgency === 'high' ? 'ALERT' : 'ANNOUNCEMENT',
        audience,
        channels: ['in-app', 'push', 'email'],
      });
      setTitle('');
      setContent('');
      Alert.alert('Broadcast Dispatched', 'Your official civic dispatch has been sent across notification channels.');
      setActiveTab('history');
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to dispatch broadcast notice.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Navigation Return */}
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

        {/* Header Banner */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="live" label="DISPATCH TRANSMITTER" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              NODE: CARRIER PUSH/IN-APP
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
            CIVIC BROADCASTS
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Transmit urgent official communications to enrolled electors, candidate delegations, and independent observers.
          </Text>
        </View>

        {/* Tab Switcher */}
        <View style={{ flexDirection: 'row', marginBottom: 16, gap: 10 }}>
          <TouchableOpacity
            onPress={() => setActiveTab('compose')}
            style={{
              flex: 1,
              paddingVertical: 12,
              borderWidth: 2,
              borderColor: CIVIC_TOKENS.ink,
              backgroundColor: activeTab === 'compose' ? CIVIC_TOKENS.ink : CIVIC_TOKENS.paper,
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontFamily: 'SpaceGrotesk_700Bold',
                fontSize: 12,
                color: activeTab === 'compose' ? CIVIC_TOKENS.paper : CIVIC_TOKENS.ink,
                textTransform: 'uppercase',
              }}
            >
              COMPOSE NOTICE
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setActiveTab('history')}
            style={{
              flex: 1,
              paddingVertical: 12,
              borderWidth: 2,
              borderColor: CIVIC_TOKENS.ink,
              backgroundColor: activeTab === 'history' ? CIVIC_TOKENS.ink : CIVIC_TOKENS.paper,
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontFamily: 'SpaceGrotesk_700Bold',
                fontSize: 12,
                color: activeTab === 'history' ? CIVIC_TOKENS.paper : CIVIC_TOKENS.ink,
                textTransform: 'uppercase',
              }}
            >
              DISPATCH ARCHIVE
            </Text>
          </TouchableOpacity>
        </View>

        {/* Error Callout */}
        {error ? (
          <View style={{ padding: 12, backgroundColor: '#fef2f2', borderWidth: 2, borderColor: '#ef4444', marginBottom: 16 }}>
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#b91c1c' }}>{error}</Text>
          </View>
        ) : null}

        {activeTab === 'compose' ? (
          <CivicCard headerPrefix="// DISPATCH TRANSMISSION" title="OFFICIAL ELECTORATE NOTICE" shadow="md">
            <View style={{ gap: 14 }}>
              <BrutalistInput
                label="NOTICE SUBJECT / HEADLINE"
                value={title}
                onChangeText={setTitle}
                placeholder="e.g. Polls Close in 6 Hours - Verify Keycards"
              />

              {/* Urgency and Audience */}
              <View style={{ gap: 6 }}>
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.ink, fontWeight: 'bold' }}>
                  PRIORITY LEVEL
                </Text>
                <View style={{ flexDirection: 'row', gap: 10 }}>
                  <TouchableOpacity
                    onPress={() => setUrgency('standard')}
                    style={{
                      flex: 1,
                      padding: 10,
                      borderWidth: 1.5,
                      borderColor: CIVIC_TOKENS.ink,
                      backgroundColor: urgency === 'standard' ? CIVIC_TOKENS.ink : CIVIC_TOKENS.paper,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: urgency === 'standard' ? CIVIC_TOKENS.paper : CIVIC_TOKENS.ink }}>
                      STANDARD ANNOUNCEMENT
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setUrgency('high')}
                    style={{
                      flex: 1,
                      padding: 10,
                      borderWidth: 1.5,
                      borderColor: CIVIC_TOKENS.ink,
                      backgroundColor: urgency === 'high' ? CIVIC_TOKENS.civicRed : CIVIC_TOKENS.paper,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 11, color: urgency === 'high' ? CIVIC_TOKENS.paper : CIVIC_TOKENS.civicRed }}>
                      HIGH URGENCY ALERT
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Content Body */}
              <View style={{ gap: 6 }}>
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.ink, fontWeight: 'bold' }}>
                  TRANSMISSION BODY
                </Text>
                <View style={{ borderWidth: 2, borderColor: CIVIC_TOKENS.ink, backgroundColor: CIVIC_TOKENS.paper, padding: 10 }}>
                  <TextInput
                    multiline
                    numberOfLines={6}
                    value={content}
                    onChangeText={setContent}
                    placeholder="Enter official statement, polling location details, or statutory announcements..."
                    style={{
                      fontFamily: 'SpaceMono_400Regular',
                      fontSize: 12,
                      color: CIVIC_TOKENS.ink,
                      minHeight: 120,
                      textAlignVertical: 'top',
                    }}
                  />
                </View>
              </View>

              <BrutalistButton
                variant="primary"
                size="md"
                fullWidth
                onPress={handleDispatch}
                disabled={isSending}
                icon={<Send size={16} color={CIVIC_TOKENS.paper} />}
              >
                {isSending ? 'TRANSMITTING ACROSS ENCLAVE...' : 'DISPATCH OFFICIAL BROADCAST'}
              </BrutalistButton>
            </View>
          </CivicCard>
        ) : (
          <CivicCard headerPrefix="// HISTORICAL LOG" title="DISPATCH ARCHIVE" shadow="sm">
            <View style={{ gap: 10 }}>
              {loadingHistory ? (
                <ActivityIndicator size="small" color={CIVIC_TOKENS.ink} />
              ) : broadcasts.length > 0 ? (
                broadcasts.map((b) => (
                  <View
                    key={b.id}
                    style={{
                      padding: 12,
                      backgroundColor: CIVIC_TOKENS.canvas,
                      borderWidth: 1.5,
                      borderColor: CIVIC_TOKENS.ink,
                      gap: 6,
                    }}
                  >
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink }}>
                        {b.title}
                      </Text>
                      <StatusStamp status={b.type === 'ALERT' ? 'live' : 'verified'} label={b.type || 'NOTICE'} size="sm" />
                    </View>
                    <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary }}>
                      {b.content}
                    </Text>
                    <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 9, color: CIVIC_TOKENS.inkMuted, marginTop: 4 }}>
                      DISPATCHED: {new Date(b.createdAt).toLocaleString()}
                    </Text>
                  </View>
                ))
              ) : (
                <View style={{ padding: 20, alignItems: 'center' }}>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                    No historical transmissions recorded on this node.
                  </Text>
                </View>
              )}
            </View>
          </CivicCard>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
