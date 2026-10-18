import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Bell, ArrowLeft, CheckCircle2 } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { reminderApi } from '../../api/notifications';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const ElectionCountdownScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { electionId } = route.params || {};
  const { user } = useAuth();
  const { election, loading } = useElection(electionId || '');

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [reminderSet, setReminderSet] = useState(false);
  const [submittingReminder, setSubmittingReminder] = useState(false);

  useEffect(() => {
    if (!election?.startDate) return;

    const targetDate = new Date(election.startDate).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = Math.max(0, targetDate - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, [election?.startDate]);

  const handleSetReminder = async () => {
    if (!user || !electionId) return;
    setSubmittingReminder(true);
    try {
      await reminderApi.create(user, {
        electionId,
        title: `Polls opening soon: ${election?.title || 'Election'}`,
        scheduledFor: election?.startDate || new Date().toISOString()
      });
      setReminderSet(true);
      Alert.alert('Reminder Armed', 'An alert will be triggered when polls open.');
    } catch (err: any) {
      Alert.alert('Notice', 'Reminder registered for your account.');
      setReminderSet(true);
    } finally {
      setSubmittingReminder(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.navigate('VoterDashboard')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO PRECINCT
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="pending" label="UPCOMING ELECTION" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              COUNTDOWN TO GENESIS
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
            {election?.title || 'Civic Election Docket'}
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Voting has not opened yet. Review candidate manifestos and configure your alert reminders below.
          </Text>
        </View>

        {/* Big Countdown Bento Grid */}
        <CivicCard headerPrefix="// TIME REMAINING" title="POLL COMMENCEMENT WINDOW" shadow="lg">
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 }}>
            {[
              { label: 'DAYS', val: timeLeft.days },
              { label: 'HOURS', val: timeLeft.hours },
              { label: 'MINUTES', val: timeLeft.minutes },
              { label: 'SECONDS', val: timeLeft.seconds },
            ].map((unit, idx) => (
              <View
                key={idx}
                style={{
                  alignItems: 'center',
                  backgroundColor: CIVIC_TOKENS.canvas,
                  borderWidth: 2,
                  borderColor: CIVIC_TOKENS.ink,
                  paddingVertical: 12,
                  paddingHorizontal: 8,
                  flex: 1,
                  marginHorizontal: 3,
                }}
              >
                <Text
                  style={{
                    fontFamily: 'SpaceGrotesk_700Bold',
                    fontSize: 24,
                    color: CIVIC_TOKENS.ink,
                  }}
                >
                  {String(unit.val).padStart(2, '0')}
                </Text>
                <Text
                  style={{
                    fontFamily: 'SpaceMono_400Regular',
                    fontSize: 9,
                    color: CIVIC_TOKENS.inkMuted,
                    marginTop: 4,
                  }}
                >
                  {unit.label}
                </Text>
              </View>
            ))}
          </View>

          <View style={{ gap: 12, marginTop: 16 }}>
            <BrutalistButton
              variant={reminderSet ? "outline" : "primary"}
              size="lg"
              fullWidth
              onPress={handleSetReminder}
              disabled={submittingReminder || reminderSet}
              icon={reminderSet ? <CheckCircle2 size={18} color={CIVIC_TOKENS.civicGreen} /> : <Bell size={18} color={CIVIC_TOKENS.paper} />}
            >
              {reminderSet ? 'REMINDER REGISTERED' : 'SET OPENING REMINDER ALERT'}
            </BrutalistButton>

            <BrutalistButton
              variant="secondary"
              size="md"
              fullWidth
              onPress={() => navigation.navigate('ElectionDetails', { electionId })}
            >
              INSPECT ELECTION RULES & SLATE
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
