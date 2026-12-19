import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Modal, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Clock, CloudUpload, Fingerprint, KeyRound, Monitor, ShieldCheck, Smartphone, Trash2 } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/account';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ListRow } from '../../components/ui/ListRow';
import { EmptyState } from '../../components/ui/EmptyState';
import { Notice } from '../../components/ui/Details';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { PressableSurface } from '../../components/ui/PressableSurface';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BORDER, COLORS, RADIUS, SHADOW, TYPE, navigationRole } from '../../theme';

export function SecuritySessionManagementScreen() {
  const navigation = useNavigation<any>();
  const { user, role } = useAuth();
  const client = useQueryClient();
  const [revokeTarget, setRevokeTarget] = useState<{ id: string; device?: string } | null>(null);
  const [revokeError, setRevokeError] = useState('');
  const sessions = useQuery({ queryKey: ['sessions', user?.uid], queryFn: () => userApi.getSessions(user!), enabled: !!user });
  const activity = useQuery({ queryKey: ['activity', user?.uid], queryFn: () => userApi.getActivityLogs(user!), enabled: !!user });
  const revoke = useMutation({
    mutationFn: (id: string) => userApi.revokeSession(user!, id),
    onSuccess: () => {
      setRevokeError('');
      setRevokeTarget(null);
      void client.invalidateQueries({ queryKey: ['sessions'] });
    },
    onError: () => {
      setRevokeTarget(null);
      setRevokeError('Couldn’t sign out this device. Check your connection and try again.');
    },
  });
  const devices = sessions.data?.sessions || [];
  const events = activity.data?.activity || [];
  return (
    <Screen
      title="Security"
      subtitle="Stay in control of your account."
      onBack={navigationRole(role) === 'voter' ? undefined : () => goBack(navigation)}
      refreshControl={
        <RefreshControl
          refreshing={sessions.isRefetching}
          onRefresh={() => {
            void sessions.refetch();
            void activity.refetch();
          }}
          tintColor={COLORS.civicBlue}
        />
      }
      bottom={
        navigationRole(role) === 'voter' ? (
          <MobileBottomNav
            role="voter"
            currentScreen="SecuritySessionManagement"
            onNavigate={screen => navigation.navigate(screen)}
          />
        ) : undefined
      }
    >
      <Card>
        <ListRow
          title="Biometric unlock"
          subtitle="Use Face ID or your fingerprint on this device"
          icon={<Fingerprint size={22} color={COLORS.civicBlue} />}
          onPress={() => navigation.navigate('BiometricSetup')}
        />
        <ListRow
          title="Change password"
          subtitle="Update your account passphrase"
          icon={<KeyRound size={20} color={COLORS.civicBlue} />}
          onPress={() => navigation.navigate('ResetPassword')}
        />
        <ListRow
          title="Offline ballot queue"
          subtitle="Check encrypted ballots waiting to submit"
          icon={<CloudUpload size={20} color={COLORS.civicBlue} />}
          onPress={() => navigation.navigate('SyncStatus')}
          last
        />
      </Card>
      {!!revokeError && <Notice tone="error">{revokeError}</Notice>}
      <Card title="Signed-in devices">
        {sessions.isLoading ? (
          <EmptyState loading title="Loading devices…" />
        ) : sessions.error ? (
          <EmptyState title="Couldn’t load devices" action="Try again" onAction={() => void sessions.refetch()} />
        ) : !devices.length ? (
          <Text style={TYPE.secondary}>No active devices were returned for this account.</Text>
        ) : (
          devices.map((session: any, index: number) => {
            const Icon = /mobile|android|ios|iphone/i.test(session.device || session.os || '') ? Smartphone : Monitor;
            return (
              <ListRow
                key={session.id}
                title={session.device || 'Unknown device'}
                last={index === devices.length - 1}
                subtitle={[
                  session.os,
                  session.location,
                  session.lastActive ? 'Active ' + new Date(session.lastActive).toLocaleDateString() : '',
                ]
                  .filter(Boolean)
                  .join(' · ')}
                icon={<Icon size={20} color={COLORS.civicBlue} />}
                trailing={
                  session.isCurrent ? (
                    <StatusBadge status="verified" label="This device" size="sm" />
                  ) : (
                    <PressableSurface
                      disabled={revoke.isPending}
                      accessibilityLabel={'Sign out ' + (session.device || 'device')}
                      style={{ minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}
                      onPress={() => setRevokeTarget({ id: session.id, device: session.device })}
                    >
                      <Trash2 size={20} color={COLORS.civicRed} />
                    </PressableSurface>
                  )
                }
              />
            );
          })
        )}
      </Card>
      <Card title="Recent activity">
        {activity.isLoading ? (
          <EmptyState loading title="Loading activity…" />
        ) : activity.error ? (
          <EmptyState title="Couldn’t load activity" action="Try again" onAction={() => void activity.refetch()} />
        ) : !events.length ? (
          <Text style={TYPE.secondary}>No recent activity to show.</Text>
        ) : (
          events.slice(0, 5).map((event: any, index: number) => (
            <ListRow
              key={event.id || index}
              title={String(event.action || event.type || 'Account activity').replaceAll('_', ' ').toLowerCase()}
              subtitle={event.createdAt ? new Date(event.createdAt).toLocaleString() : undefined}
              icon={<Clock size={18} color={COLORS.civicBlue} />}
              last={index === Math.min(events.length, 5) - 1}
            />
          ))
        )}
        <View style={{ height: 12 }} />
        <Button variant="secondary" onPress={() => navigation.navigate('VoterActivityLogs')}>
          View all activity
        </Button>
      </Card>
      <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 8 }}>
        <ShieldCheck size={19} color={COLORS.inkSecondary} />
        <Text style={[TYPE.caption, { flex: 1 }]}>
          Don’t recognize a device? Sign it out and change your password.
        </Text>
      </View>

      <Modal visible={!!revokeTarget} transparent animationType="fade" onRequestClose={() => setRevokeTarget(null)}>
        <View style={styles.overlay}>
          <Pressable accessibilityLabel="Cancel" style={StyleSheet.absoluteFill} onPress={() => setRevokeTarget(null)} />
          <ScrollView accessibilityViewIsModal style={styles.dialog} contentContainerStyle={{ padding: 22, gap: 16 }}>
            <Text accessibilityRole="header" style={TYPE.heading}>
              Sign out {revokeTarget?.device || 'this device'}?
            </Text>
            <Text style={TYPE.secondary}>It will need to sign in again to access your account.</Text>
            <Button
              variant="danger"
              loading={revoke.isPending}
              onPress={() => {
                if (revokeTarget) revoke.mutate(revokeTarget.id);
              }}
            >
              Sign out
            </Button>
            <Button variant="secondary" disabled={revoke.isPending} onPress={() => setRevokeTarget(null)}>
              Cancel
            </Button>
          </ScrollView>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(9,9,11,0.55)',
  },
  dialog: {
    width: '100%',
    maxWidth: 400,
    maxHeight: '90%',
    flexGrow: 0,
    backgroundColor: COLORS.paper,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    ...SHADOW.lg,
  },
});
