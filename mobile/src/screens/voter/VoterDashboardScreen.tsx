import { useEffect } from 'react';
import { RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { Bell, ChevronRight, Fingerprint, LockKeyhole, Vote } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { notificationApi } from '../../api/notifications';
import { OfflineSyncService } from '../../services/offlineSync';
import { ElectionCard, electionPhase } from '../../components/ElectionCard';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { ListRow } from '../../components/ui/ListRow';
import { EmptyState } from '../../components/ui/EmptyState';
import { PressableSurface } from '../../components/ui/PressableSurface';
import { BORDER, COLORS, RADIUS, SHADOW, TYPE } from '../../theme';

export function VoterDashboardScreen() {
  const { user } = useAuth();
  const navigation = useNavigation<any>();
  useEffect(() => {
    OfflineSyncService.syncQueue().catch(error => console.error('Offline vote sync failed:', error));
  }, []);
  const { data, isLoading, error, refetch, isRefetching } = useQuery({
    queryKey: ['elections', 'active', user?.uid],
    queryFn: () => electionApi.listActive(user!),
    enabled: !!user,
  });
  const notifications = useQuery({
    queryKey: ['notifications', user?.uid],
    queryFn: () => notificationApi.list(user!),
    enabled: !!user,
  });
  const elections = data?.elections || [];
  const open = elections.filter(election => electionPhase(election) === 'active');
  const upcoming = elections.filter(election => electionPhase(election) === 'upcoming');
  const featured = [...open, ...upcoming].slice(0, 2);
  const firstName = user?.displayName?.split(' ')[0];

  return (
    <Screen
      title={firstName ? `Hello, ${firstName}.` : 'Your vote matters.'}
      subtitle="Your elections, all in one place."
      actions={[
        {
          iconNode: <Bell size={20} color={COLORS.ink} />,
          label: 'Notifications',
          badge: (notifications.data?.unreadCount || 0) > 0,
          onPress: () => navigation.navigate('NotificationsInbox'),
        },
      ]}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={() => {
            void refetch();
            void notifications.refetch();
          }}
          tintColor={COLORS.civicBlue}
        />
      }
      bottom={<MobileBottomNav role="voter" currentScreen="VoterDashboard" onNavigate={screen => navigation.navigate(screen)} />}
    >
      <View style={styles.summary}>
        <View style={styles.summaryIcon}>
          <Vote size={24} color={COLORS.paper} strokeWidth={2.5} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={TYPE.heading}>
            {isLoading
              ? 'Finding your elections'
              : open.length
                ? `${open.length} election${open.length === 1 ? '' : 's'} open for voting`
                : 'You’re all caught up'}
          </Text>
          <Text style={[TYPE.secondary, { color: COLORS.ink }]}>
            {open.length
              ? 'Take a moment. Make a difference.'
              : upcoming.length
                ? `${upcoming.length} upcoming. We’ll keep you informed.`
                : 'New elections will appear here when available.'}
          </Text>
        </View>
      </View>
      <View style={styles.section}>
        <Text accessibilityRole="header" style={TYPE.heading}>
          Your elections
        </Text>
        <PressableSurface
          onPress={() => navigation.navigate('ElectionsList')}
          pressOffset={1}
          accessibilityLabel="See all elections"
          style={styles.seeAll}
        >
          <Text style={[TYPE.label, { color: COLORS.civicBlue }]}>See all</Text>
          <ChevronRight size={14} color={COLORS.civicBlue} strokeWidth={2.5} />
        </PressableSurface>
      </View>
      {isLoading ? (
        <Card>
          <EmptyState loading title="Loading elections…" />
        </Card>
      ) : error ? (
        <Card>
          <EmptyState
            title="Couldn’t load elections"
            message="Check your connection and try again."
            action="Try again"
            onAction={() => void refetch()}
          />
        </Card>
      ) : featured.length ? (
        featured.map(election => (
          <ElectionCard
            key={election.id}
            election={election}
            onPress={() => navigation.navigate('ElectionDetails', { electionId: election.id })}
          />
        ))
      ) : (
        <Card>
          <EmptyState
            icon={<Vote size={24} color={COLORS.civicBlue} />}
            title="No elections right now"
            message="You’ll find your organization’s elections here when they’re available."
            action="Browse elections"
            onAction={() => navigation.navigate('ElectionsList')}
          />
        </Card>
      )}
      <Card title="Your account">
        <ListRow
          title="Security & sessions"
          subtitle="Review devices signed in to your account"
          icon={<LockKeyhole size={19} color={COLORS.civicBlue} />}
          onPress={() => navigation.navigate('SecuritySessionManagement')}
        />
        <ListRow
          title="Biometric sign-in"
          subtitle="Set up a familiar way to unlock"
          icon={<Fingerprint size={19} color={COLORS.civicBlue} />}
          onPress={() => navigation.navigate('BiometricSetup')}
          last
        />
      </Card>
      <View style={styles.privacy}>
        <LockKeyhole size={15} color={COLORS.inkSecondary} />
        <Text style={[TYPE.caption, { flex: 1 }]}>
          Your ballot is encrypted before it leaves this device.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: 'row',
    gap: 14,
    backgroundColor: COLORS.blueTint,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    padding: 16,
    alignItems: 'center',
    ...SHADOW.md,
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.small,
    backgroundColor: COLORS.civicBlue,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: -8, gap: 12 },
  seeAll: { minHeight: 40, flexDirection: 'row', alignItems: 'center', gap: 3 },
  privacy: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4 },
});
