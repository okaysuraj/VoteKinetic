import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Shield,
  Smartphone,
  Monitor,
  Trash2,
  MapPin,
  Clock,
  Fingerprint,
  Key,
  AlertTriangle,
  CheckCircle2,
  Wifi,
  Globe,
} from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'JUST NOW';
  if (mins < 60) return `${mins}M AGO`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}H AGO`;
  const days = Math.floor(hours / 24);
  return `${days}D AGO`;
}

function getDeviceIcon(device?: string, os?: string) {
  const str = `${device || ''} ${os || ''}`.toLowerCase();
  if (str.includes('mobile') || str.includes('android') || str.includes('ios') || str.includes('iphone')) {
    return <Smartphone size={16} color={CIVIC_TOKENS.ink} />;
  }
  return <Monitor size={16} color={CIVIC_TOKENS.ink} />;
}

export const SecuritySessionManagementScreen = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: sessionsData, isLoading: sessionsLoading, refetch: refetchSessions, isRefetching } = useQuery({
    queryKey: ['sessions'],
    queryFn: () => userApi.getSessions(user!),
    enabled: !!user,
  });

  const { data: activityData, isLoading: activityLoading } = useQuery({
    queryKey: ['activity'],
    queryFn: () => userApi.getActivityLogs(user!),
    enabled: !!user,
  });

  const revokeMutation = useMutation({
    mutationFn: (sessionId: string) => userApi.revokeSession(user!, sessionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
    },
  });

  const sessions = sessionsData?.sessions || [];
  const activities = activityData?.activity || [];
  const currentSession = sessions.find((s: any) => s.isCurrent);
  const otherSessions = sessions.filter((s: any) => !s.isCurrent);

  const handleRevoke = (sessionId: string) => {
    Alert.alert(
      'REVOKE SESSION',
      'Terminate this authenticated session? The device will be signed out immediately.',
      [
        { text: 'CANCEL', style: 'cancel' },
        {
          text: 'REVOKE',
          style: 'destructive',
          onPress: () => revokeMutation.mutate(sessionId),
        },
      ]
    );
  };

  const isLoading = sessionsLoading || activityLoading;

  return (
    <View style={styles.root}>
      <MobileTopBar
        title="SECURITY"
        actions={[
          {
            iconNode: <Shield size={16} color={CIVIC_TOKENS.ink} />,
          },
        ]}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetchSessions} tintColor={CIVIC_TOKENS.ink} />
        }
      >
        {isLoading ? (
          <View style={styles.stateContainer}>
            <View style={styles.stateIconBox}>
              <ActivityIndicator size="small" color={CIVIC_TOKENS.ink} />
            </View>
            <Text style={styles.stateText}>SCANNING ACTIVE SESSIONS...</Text>
          </View>
        ) : (
          <>
            {/* Security Status Banner */}
            <View style={styles.securityBanner}>
              <View style={styles.bannerIconBox}>
                <CheckCircle2 size={18} color={CIVIC_TOKENS.paper} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.bannerTitle}>SESSION INTEGRITY: NOMINAL</Text>
                <Text style={styles.bannerText}>
                  {sessions.length} active session{sessions.length !== 1 ? 's' : ''} • E2E encrypted
                </Text>
              </View>
              <StatusStamp status="verified" label="SECURE" size="sm" />
            </View>

            {/* Current Session */}
            {currentSession && (
              <CivicCard
                headerPrefix="// ACTIVE"
                title="CURRENT SESSION"
                headerRight={<StatusStamp status="live" label="THIS DEVICE" size="sm" />}
                shadow="sm"
                style={styles.card}
              >
                <View style={styles.sessionContent}>
                  <View style={styles.sessionRow}>
                    <View style={styles.sessionIcon}>
                      {getDeviceIcon(currentSession.device, currentSession.os)}
                    </View>
                    <View style={styles.sessionTextBlock}>
                      <Text style={styles.sessionDevice}>
                        {currentSession.device || 'Unknown Device'}
                      </Text>
                      <Text style={styles.sessionOs}>
                        {currentSession.os || 'Unknown OS'}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.sessionMeta}>
                    <View style={styles.metaItem}>
                      <MapPin size={10} color={CIVIC_TOKENS.inkMuted} />
                      <Text style={styles.metaText}>
                        {currentSession.location || 'Unknown Location'}
                      </Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Globe size={10} color={CIVIC_TOKENS.inkMuted} />
                      <Text style={styles.metaText}>
                        {currentSession.ipAddress || '—'}
                      </Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Clock size={10} color={CIVIC_TOKENS.inkMuted} />
                      <Text style={styles.metaText}>
                        LAST ACTIVE {timeAgo(currentSession.lastActive)}
                      </Text>
                    </View>
                  </View>
                </View>
              </CivicCard>
            )}

            {/* Other Sessions */}
            <CivicCard
              headerPrefix="// REGISTRY"
              title="OTHER SESSIONS"
              headerRight={
                <Text style={styles.sessionCount}>
                  {otherSessions.length} DEVICE{otherSessions.length !== 1 ? 'S' : ''}
                </Text>
              }
              shadow="sm"
              style={styles.card}
            >
              {otherSessions.length === 0 ? (
                <View style={styles.emptyState}>
                  <View style={styles.emptyIcon}>
                    <Wifi size={18} color={CIVIC_TOKENS.inkMuted} />
                  </View>
                  <Text style={styles.emptyText}>NO OTHER SESSIONS</Text>
                  <Text style={styles.emptySubtext}>
                    This is the only authenticated device
                  </Text>
                </View>
              ) : (
                <View style={styles.sessionList}>
                  {otherSessions.map((session: any, index: number) => (
                    <View
                      key={session.id}
                      style={[
                        styles.otherSession,
                        index < otherSessions.length - 1 && styles.otherSessionBorder,
                      ]}
                    >
                      <View style={styles.otherSessionTop}>
                        <View style={styles.sessionRow}>
                          <View style={styles.sessionIconSmall}>
                            {getDeviceIcon(session.device, session.os)}
                          </View>
                          <View style={styles.sessionTextBlock}>
                            <Text style={styles.sessionDevice}>
                              {session.device || 'Unknown Device'}
                            </Text>
                            <Text style={styles.sessionOs}>
                              {session.os || 'Unknown OS'} • {session.ipAddress || '—'}
                            </Text>
                          </View>
                        </View>
                        <TouchableOpacity
                          style={styles.revokeBtn}
                          onPress={() => handleRevoke(session.id)}
                        >
                          <Trash2 size={14} color={CIVIC_TOKENS.civicRed} />
                        </TouchableOpacity>
                      </View>
                      <Text style={styles.sessionTime}>
                        LAST ACTIVE {timeAgo(session.lastActive)} • {session.location || 'Unknown'}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </CivicCard>

            {/* Recent Security Activity */}
            <CivicCard
              headerPrefix="// LEDGER"
              title="SECURITY LOG"
              shadow="sm"
              style={styles.card}
            >
              {activities.length === 0 ? (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyText}>NO ACTIVITY LOGGED</Text>
                </View>
              ) : (
                <View style={styles.activityList}>
                  {activities.slice(0, 10).map((log: any, index: number) => (
                    <View
                      key={log.id || index}
                      style={[
                        styles.activityItem,
                        index < Math.min(activities.length, 10) - 1 && styles.activityBorder,
                      ]}
                    >
                      <View style={styles.activityIcon}>
                        <Key size={12} color={CIVIC_TOKENS.ink} />
                      </View>
                      <View style={styles.activityTextBlock}>
                        <View style={styles.activityTitleRow}>
                          <Text style={styles.activityTitle} numberOfLines={1}>
                            {log.action || log.type || 'Activity'}
                          </Text>
                          <Text style={styles.activityTime}>
                            {log.createdAt ? timeAgo(log.createdAt) : '—'}
                          </Text>
                        </View>
                        {log.details && (
                          <Text style={styles.activityMeta} numberOfLines={1}>
                            {typeof log.details === 'string'
                              ? log.details
                              : JSON.stringify(log.details).substring(0, 60)}
                          </Text>
                        )}
                        {log.ipAddress && (
                          <Text style={styles.activityMeta}>IP: {log.ipAddress}</Text>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </CivicCard>

            {/* Quick Actions */}
            <View style={styles.quickActions}>
              <BrutalistButton
                variant="secondary"
                size="md"
                fullWidth
                onPress={() => navigation.navigate('BiometricSetup')}
                iconLeft={<Fingerprint size={16} color={CIVIC_TOKENS.ink} />}
                style={styles.actionBtn}
              >
                CONFIGURE BIOMETRICS
              </BrutalistButton>

              <BrutalistButton
                variant="secondary"
                size="md"
                fullWidth
                onPress={() => navigation.navigate('VoterActivityLogs')}
                iconLeft={<Clock size={16} color={CIVIC_TOKENS.ink} />}
                style={styles.actionBtn}
              >
                FULL AUDIT TRAIL
              </BrutalistButton>
            </View>

            <View style={{ height: 80 }} />
          </>
        )}
      </ScrollView>

      <MobileBottomNav
        role="voter"
        currentScreen="SecuritySessionManagement"
        onNavigate={(screen) => navigation.navigate(screen)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: CIVIC_TOKENS.canvas },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 16 },
  card: { marginBottom: 16 },

  // States
  stateContainer: { alignItems: 'center', paddingVertical: 60, gap: 10 },
  stateIconBox: {
    width: 56, height: 56,
    borderWidth: 2, borderColor: CIVIC_TOKENS.ink,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 8,
  },
  stateText: {
    fontFamily: 'SpaceGrotesk-Bold', fontSize: 12,
    color: CIVIC_TOKENS.ink, letterSpacing: 1,
    textTransform: 'uppercase',
  },

  // Security Banner
  securityBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    padding: 14, backgroundColor: '#166534',
    borderWidth: 2, borderColor: '#166534',
    marginBottom: 16,
  },
  bannerIconBox: {
    width: 36, height: 36,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center', justifyContent: 'center',
  },
  bannerTitle: {
    fontFamily: 'SpaceGrotesk-Bold', fontSize: 11,
    color: '#FFFFFF', letterSpacing: 1, textTransform: 'uppercase',
    marginBottom: 2,
  },
  bannerText: {
    fontFamily: 'PlusJakartaSans', fontSize: 11,
    color: 'rgba(255,255,255,0.65)',
  },

  // Session Card
  sessionContent: { gap: 14 },
  sessionRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sessionIcon: {
    width: 40, height: 40,
    borderWidth: 1.5, borderColor: CIVIC_TOKENS.ink,
    backgroundColor: CIVIC_TOKENS.canvas,
    alignItems: 'center', justifyContent: 'center',
  },
  sessionIconSmall: {
    width: 32, height: 32,
    borderWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle,
    alignItems: 'center', justifyContent: 'center',
  },
  sessionTextBlock: { flex: 1, gap: 2 },
  sessionDevice: {
    fontFamily: 'PlusJakartaSans-SemiBold', fontSize: 13,
    color: CIVIC_TOKENS.ink,
  },
  sessionOs: {
    fontFamily: 'SpaceMono', fontSize: 10,
    color: CIVIC_TOKENS.inkMuted,
  },
  sessionMeta: {
    gap: 6, paddingLeft: 52,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: {
    fontFamily: 'SpaceMono', fontSize: 9,
    color: CIVIC_TOKENS.inkMuted, letterSpacing: 1,
    textTransform: 'uppercase',
  },

  // Other Sessions
  sessionCount: {
    fontFamily: 'SpaceMono', fontSize: 9,
    color: CIVIC_TOKENS.inkMuted, letterSpacing: 1.5,
  },
  sessionList: { gap: 0 },
  otherSession: { paddingVertical: 12 },
  otherSessionBorder: {
    borderBottomWidth: 1,
    borderBottomColor: CIVIC_TOKENS.wireHairline,
  },
  otherSessionTop: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
  },
  revokeBtn: {
    width: 32, height: 32,
    borderWidth: 1, borderColor: CIVIC_TOKENS.civicRed,
    alignItems: 'center', justifyContent: 'center',
  },
  sessionTime: {
    fontFamily: 'SpaceMono', fontSize: 9,
    color: CIVIC_TOKENS.inkMuted, letterSpacing: 1,
    textTransform: 'uppercase', marginTop: 6, paddingLeft: 44,
  },

  // Empty
  emptyState: { alignItems: 'center', paddingVertical: 20, gap: 6 },
  emptyIcon: {
    width: 40, height: 40,
    borderWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle,
    alignItems: 'center', justifyContent: 'center', marginBottom: 4,
  },
  emptyText: {
    fontFamily: 'SpaceGrotesk-Bold', fontSize: 12,
    color: CIVIC_TOKENS.ink, letterSpacing: 1,
  },
  emptySubtext: {
    fontFamily: 'PlusJakartaSans', fontSize: 11,
    color: CIVIC_TOKENS.inkMuted,
  },

  // Activity Log
  activityList: { gap: 0 },
  activityItem: {
    flexDirection: 'row', gap: 10, paddingVertical: 10,
  },
  activityBorder: {
    borderBottomWidth: 1,
    borderBottomColor: CIVIC_TOKENS.wireHairline,
  },
  activityIcon: {
    width: 24, height: 24,
    borderWidth: 1, borderColor: CIVIC_TOKENS.wireSubtle,
    alignItems: 'center', justifyContent: 'center', marginTop: 2,
  },
  activityTextBlock: { flex: 1, gap: 2 },
  activityTitleRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  activityTitle: {
    fontFamily: 'PlusJakartaSans-Medium', fontSize: 12,
    color: CIVIC_TOKENS.ink, flex: 1,
  },
  activityTime: {
    fontFamily: 'SpaceMono', fontSize: 8,
    color: CIVIC_TOKENS.inkMuted, letterSpacing: 1,
  },
  activityMeta: {
    fontFamily: 'SpaceMono', fontSize: 9,
    color: CIVIC_TOKENS.inkSecondary,
  },

  // Quick Actions
  quickActions: { gap: 10, marginBottom: 16 },
  actionBtn: { marginBottom: 0 },
});
