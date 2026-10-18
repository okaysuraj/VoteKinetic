import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { reminderApi } from '../../api/notifications';

import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const ReminderSchedulingScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { user } = useAuth();

  const [reminders, setReminders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchReminders = async () => {
    if (!user) return;
    try {
      const res = await reminderApi.list(user, electionId);
      setReminders(res.reminders || []);
    } catch (err) {
      console.error('Failed to load reminders', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, [user, electionId]);

  const handleCreateReminder = async () => {
    if (!title.trim() || !user) {
      setError('Please provide a reminder message.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await reminderApi.create(user, {
        electionId,
        message: title.trim(),
        title: title.trim(),
        scheduledAt: dateStr || new Date(Date.now() + 86400000).toISOString(),
        scheduledFor: dateStr || new Date(Date.now() + 86400000).toISOString(),
      });
      setTitle('');
      setDateStr('');
      fetchReminders();
      Alert.alert('Reminder Armed', 'Elector notification has been scheduled.');
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to schedule reminder.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReminder = async (id: string) => {
    if (!user) return;
    try {
      await reminderApi.delete(user, id);
      fetchReminders();
    } catch (err: any) {
      Alert.alert('Error', 'Failed to remove reminder.');
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={CIVIC_TOKENS.ink} />
        <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkMuted, marginTop: 12 }}>
          ACCESSING DISPATCH CRON ROSTER...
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
            <StatusStamp status="live" label="NOTIFICATION ENGINE" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              SCHEDULED: {reminders.length}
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
            REMINDER SCHEDULER
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Program push and email notification dispatches to remind registered electors before ballot closure.
          </Text>
        </View>

        {/* Create Reminder Card */}
        <CivicCard headerPrefix="// DISPATCH CONFIG" title="SCHEDULE NEW NOTICE" shadow="md">
          <View style={{ gap: 14 }}>
            {error ? (
              <View style={{ padding: 10, backgroundColor: '#fef2f2', borderWidth: 1, borderColor: '#ef4444' }}>
                <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: '#b91c1c' }}>
                  {error}
                </Text>
              </View>
            ) : null}

            <BrutalistInput
              label="NOTIFICATION MESSAGE"
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. 24 Hours Remaining to Seal Your Ballot"
            />

            <BrutalistButton
              variant="primary"
              size="md"
              fullWidth
              onPress={handleCreateReminder}
              disabled={submitting}
              icon={<Plus size={16} color={CIVIC_TOKENS.paper} />}
            >
              {submitting ? 'PROGRAMMING DISPATCH...' : 'PROGRAM NOTIFICATION'}
            </BrutalistButton>
          </View>
        </CivicCard>

        {/* Existing Reminders List */}
        <View style={{ marginTop: 20 }}>
          <CivicCard headerPrefix="// ACTIVE CRON" title="SCHEDULED DISPATCHES" shadow="sm">
            <View style={{ gap: 10 }}>
              {reminders.length > 0 ? (
                reminders.map((rem: any) => (
                  <View
                    key={rem.id}
                    style={{
                      padding: 12,
                      backgroundColor: CIVIC_TOKENS.canvas,
                      borderWidth: 1.5,
                      borderColor: CIVIC_TOKENS.ink,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <View style={{ flex: 1, paddingRight: 8 }}>
                      <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 13, color: CIVIC_TOKENS.ink }}>
                        {rem.message || rem.title || 'Notice to Electors'}
                      </Text>
                      <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted, marginTop: 2 }}>
                        SCHEDULED: {rem.scheduledAt || rem.scheduledFor ? new Date(rem.scheduledAt || rem.scheduledFor).toLocaleDateString() : 'ASAP'}
                      </Text>
                    </View>
                    <BrutalistButton
                      variant="outline"
                      size="sm"
                      onPress={() => handleDeleteReminder(rem.id)}
                      icon={<Trash2 size={14} color={CIVIC_TOKENS.civicRed} />}
                    >
                      DELETE
                    </BrutalistButton>
                  </View>
                ))
              ) : (
                <View style={{ padding: 16, backgroundColor: CIVIC_TOKENS.canvas, borderWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle, alignItems: 'center' }}>
                  <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted }}>
                    No automated notifications scheduled yet.
                  </Text>
                </View>
              )}
            </View>
          </CivicCard>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
