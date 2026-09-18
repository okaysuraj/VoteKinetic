import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Bell,
  BellOff,
  CheckCheck,
  ShieldAlert,
  BarChart3,
  Vote,
  Info,
  Settings,
  ChevronRight,
  Inbox,
} from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, NotificationItem } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

const TYPE_ICON: Record<string, (color: string) => React.ReactNode> = {
  security: (c) => <ShieldAlert size={14} color={c} />,
  analytics: (c) => <BarChart3 size={14} color={c} />,
  ballot: (c) => <Vote size={14} color={c} />,
  admin: (c) => <Settings size={14} color={c} />,
  info: (c) => <Info size={14} color={c} />,
};

const TYPE_LABEL: Record<string, string> = {
  security: 'SECURITY',
  analytics: 'ANALYTICS',
  ballot: 'BALLOT',
  admin: 'ADMIN',
  info: 'INFO',
};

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

export const NotificationsInboxScreen = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => notificationApi.list(user!),
    enabled: !!user,
  });

  const markAllMutation = useMutation({
    mutationFn: () => notificationApi.markAllRead(user!),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const markReadMutation = useMutation({
    mutationFn: (id: string) => notificationApi.markRead(user!, id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const notifications = data?.notifications || [];
  const unreadCount = data?.unreadCount || 0;

  const handleNotificationPress = (item: NotificationItem) => {
    if (!item.isRead) {
      markReadMutation.mutate(item.id);
    }
    navigation.navigate('NotificationDetails', { notificationId: item.id });
  };

  return (
    <View style={styles.root}>
      <MobileTopBar
        title="NOTIFICATIONS"
        onBack={() => navigation.goBack()}
        actions={[
          {
            iconNode: <CheckCheck size={16} color={CIVIC_TOKENS.ink} />,
            onPress: () => markAllMutation.mutate(),
          },
        ]}
      />

      {/* Unread counter bar */}
      <View style={styles.counterBar}>
        <View style={styles.counterLeft}>
          <Text style={styles.counterPrefix}>// INBOX</Text>
          {unreadCount > 0 && (
            <StatusStamp status="live" label={`${unreadCount} UNREAD`} size="sm" />
          )}
        </View>
        <Text style={styles.counterTotal}>
          {notifications.length} TOTAL
        </Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={CIVIC_TOKENS.ink} />
        }
      >
        {isLoading ? (
          <View style={styles.stateContainer}>
            <View style={styles.stateIconBox}>
              <ActivityIndicator size="small" color={CIVIC_TOKENS.ink} />
            </View>
            <Text style={styles.stateText}>DECRYPTING MESSAGES...</Text>
          </View>
        ) : notifications.length === 0 ? (
          <View style={styles.stateContainer}>
            <View style={styles.emptyIconBox}>
              <Inbox size={24} color={CIVIC_TOKENS.inkMuted} />
            </View>
            <Text style={styles.stateText}>INBOX CLEAR</Text>
            <Text style={styles.stateSubtext}>No notifications at this time</Text>
          </View>
        ) : (
          <View style={styles.list}>
            {notifications.map((item: NotificationItem, index: number) => {
              const typeKey = item.type || 'info';
              const iconRenderer = TYPE_ICON[typeKey] || TYPE_ICON.info;

              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.notifCard,
                    !item.isRead && styles.notifUnread,
                  ]}
                  onPress={() => handleNotificationPress(item)}
                  activeOpacity={0.7}
                >
                  {/* Unread indicator */}
                  {!item.isRead && <View style={styles.unreadDot} />}

                  <View style={styles.notifRow}>
                    <View style={[styles.notifIcon, !item.isRead && styles.notifIconUnread]}>
                      {iconRenderer(item.isRead ? CIVIC_TOKENS.inkMuted : CIVIC_TOKENS.ink)}
                    </View>
                    <View style={styles.notifContent}>
                      <View style={styles.notifHeader}>
                        <Text style={styles.notifType}>
                          {TYPE_LABEL[typeKey] || 'NOTICE'}
                        </Text>
                        <Text style={styles.notifTime}>{timeAgo(item.createdAt)}</Text>
                      </View>
                      <Text
                        style={[styles.notifTitle, !item.isRead && styles.notifTitleUnread]}
                        numberOfLines={1}
                      >
                        {item.title}
                      </Text>
                      <Text style={styles.notifBody} numberOfLines={2}>
                        {item.content}
                      </Text>
                    </View>
                    <ChevronRight size={14} color={CIVIC_TOKENS.inkMuted} style={{ marginTop: 12 }} />
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: CIVIC_TOKENS.canvas,
  },
  counterBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: CIVIC_TOKENS.paper,
    borderBottomWidth: 1,
    borderBottomColor: CIVIC_TOKENS.wireHairline,
  },
  counterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  counterPrefix: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1.5,
  },
  counterTotal: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1.5,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 16 },

  // States
  stateContainer: { alignItems: 'center', paddingVertical: 60, gap: 10 },
  stateIconBox: {
    width: 56,
    height: 56,
    borderWidth: 2,
    borderColor: CIVIC_TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  emptyIconBox: {
    width: 56,
    height: 56,
    borderWidth: 1.5,
    borderColor: CIVIC_TOKENS.wireSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  stateText: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 14,
    color: CIVIC_TOKENS.ink,
    letterSpacing: 1,
  },
  stateSubtext: {
    fontFamily: 'PlusJakartaSans',
    fontSize: 12,
    color: CIVIC_TOKENS.inkMuted,
    textAlign: 'center',
  },

  // List
  list: { gap: 8 },

  // Notification card
  notifCard: {
    backgroundColor: CIVIC_TOKENS.paper,
    borderWidth: 1.5,
    borderColor: CIVIC_TOKENS.wireSubtle,
    padding: 14,
    position: 'relative',
  },
  notifUnread: {
    borderColor: CIVIC_TOKENS.ink,
    borderWidth: 2,
    shadowColor: CIVIC_TOKENS.ink,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
  },
  unreadDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 6,
    height: 6,
    backgroundColor: CIVIC_TOKENS.civicBlue,
  },
  notifRow: {
    flexDirection: 'row',
    gap: 12,
  },
  notifIcon: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: CIVIC_TOKENS.wireSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  notifIconUnread: {
    borderColor: CIVIC_TOKENS.ink,
    backgroundColor: CIVIC_TOKENS.canvas,
  },
  notifContent: { flex: 1, gap: 3 },
  notifHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notifType: {
    fontFamily: 'SpaceMono-Bold',
    fontSize: 8,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  notifTime: {
    fontFamily: 'SpaceMono',
    fontSize: 8,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1,
  },
  notifTitle: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 13,
    color: CIVIC_TOKENS.inkSecondary,
  },
  notifTitleUnread: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    color: CIVIC_TOKENS.ink,
  },
  notifBody: {
    fontFamily: 'PlusJakartaSans',
    fontSize: 11,
    color: CIVIC_TOKENS.inkMuted,
    lineHeight: 16,
  },
});
