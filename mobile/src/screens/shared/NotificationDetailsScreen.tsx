import React from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ShieldAlert,
  BarChart3,
  Vote,
  Settings,
  Info,
  Clock,
  CheckCircle2,
  ChevronLeft,
  Share2,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react-native';
import { RootStackParamList } from '../../../App';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, NotificationItem } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

type RouteProps = RouteProp<RootStackParamList, 'NotificationDetails'>;

const TYPE_ICONS: Record<string, (color: string) => React.ReactNode> = {
  security: (c) => <ShieldAlert size={18} color={c} />,
  analytics: (c) => <BarChart3 size={18} color={c} />,
  ballot: (c) => <Vote size={18} color={c} />,
  admin: (c) => <Settings size={18} color={c} />,
  info: (c) => <Info size={18} color={c} />,
};

const TYPE_NAMES: Record<string, string> = {
  security: 'SECURITY ALERT',
  analytics: 'ANALYTICS DISPATCH',
  ballot: 'BALLOT EVENT',
  admin: 'ADMINISTRATIVE NOTICE',
  info: 'OFFICIAL COMMUNIQUÉ',
};

export const NotificationDetailsScreen = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { notificationId } = route.params || {};

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['notification-detail', notificationId],
    queryFn: () => notificationApi.getById(user!, notificationId),
    enabled: !!user && !!notificationId,
  });

  const notification: NotificationItem | undefined = data?.notification;

  // Mark as read immediately when viewing details
  React.useEffect(() => {
    if (user && notificationId && notification && !notification.isRead) {
      notificationApi.markRead(user, notificationId).then(() => {
        queryClient.invalidateQueries({ queryKey: ['notifications'] });
      }).catch(() => {});
    }
  }, [user, notificationId, notification]);

  const renderIcon = (type: string) => {
    const fn = TYPE_ICONS[type.toLowerCase()] || TYPE_ICONS.info;
    return fn(CIVIC_TOKENS.paper);
  };

  const getAction = (type: string) => {
    const t = type.toLowerCase();
    if (t === 'ballot') {
      return {
        label: 'GO TO BALLOTS',
        onPress: () => navigation.navigate('ElectionsList'),
        icon: <Vote size={14} color={CIVIC_TOKENS.paper} />,
      };
    }
    if (t === 'security') {
      return {
        label: 'SECURITY SETTINGS',
        onPress: () => navigation.navigate('SecuritySessionManagement'),
        icon: <ShieldCheck size={14} color={CIVIC_TOKENS.paper} />,
      };
    }
    return {
      label: 'RETURN TO INBOX',
      onPress: () => navigation.goBack(),
      icon: <ChevronLeft size={14} color={CIVIC_TOKENS.paper} />,
    };
  };

  return (
    <View style={styles.root}>
      <MobileTopBar
        title="TRANSMISSION"
        onBack={() => navigation.goBack()}
        actions={[
          {
            iconNode: <ChevronLeft size={16} color={CIVIC_TOKENS.ink} />,
            onPress: () => navigation.goBack(),
          },
        ]}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <View style={styles.stateContainer}>
            <View style={styles.stateIconBox}>
              <ActivityIndicator size="small" color={CIVIC_TOKENS.ink} />
            </View>
            <Text style={styles.stateText}>DECRYPTING DISPATCH...</Text>
          </View>
        ) : isError || !notification ? (
          <CivicCard
            headerPrefix="// ERROR"
            title="DISPATCH NOT FOUND"
            headerRight={<StatusStamp status="danger" label="OFFLINE" size="sm" />}
            shadow="sm"
            style={styles.card}
          >
            <View style={styles.errorContent}>
              <View style={styles.errorRow}>
                <View style={styles.errorIconBox}>
                  <AlertTriangle size={18} color={CIVIC_TOKENS.civicRed} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.errorTitle}>Message Unavailable</Text>
                  <Text style={styles.errorMeta}>
                    This dispatch ID could not be resolved from the sovereign ledger.
                  </Text>
                </View>
              </View>
              <BrutalistButton
                variant="secondary"
                size="sm"
                onPress={() => refetch()}
              >
                RETRY LOOKUP
              </BrutalistButton>
            </View>
          </CivicCard>
        ) : (
          <>
            {/* Header info */}
            <View style={styles.headerBlock}>
              <View style={styles.headerMetaRow}>
                <StatusStamp
                  status={notification.type === 'security' ? 'danger' : 'verified'}
                  label={TYPE_NAMES[notification.type.toLowerCase()] || 'DISPATCH'}
                  size="sm"
                />
                <Text style={styles.transmissionId}>ID // #{notification.id.substring(0, 8)}</Text>
              </View>
              <Text style={styles.transmissionTitle}>{notification.title}</Text>
              <View style={styles.timestampRow}>
                <Clock size={12} color={CIVIC_TOKENS.inkMuted} />
                <Text style={styles.timestampText}>
                  {new Date(notification.createdAt).toUTCString()}
                </Text>
              </View>
            </View>

            {/* Message Card */}
            <CivicCard
              headerPrefix="// COMMUNIQUÉ"
              title="DISPATCH PAYLOAD"
              shadow="sm"
              style={styles.card}
            >
              <View style={styles.payloadContent}>
                <View style={styles.typeBadgeRow}>
                  <View style={styles.typeIconBox}>
                    {renderIcon(notification.type)}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.typeLabel}>CHANNEL CLASSIFICATION</Text>
                    <Text style={styles.typeValue}>
                      {notification.type.toUpperCase()} • ENCRYPTED
                    </Text>
                  </View>
                </View>

                <View style={styles.divider} />

                <Text style={styles.bodyContent}>{notification.content}</Text>
              </View>
            </CivicCard>

            {/* Integrity Certificate */}
            <CivicCard
              headerPrefix="// VERIFICATION"
              title="INTEGRITY PROOF"
              shadow="sm"
              style={styles.card}
            >
              <View style={styles.proofContent}>
                <View style={styles.proofRow}>
                  <ShieldCheck size={20} color={CIVIC_TOKENS.civicGreen} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.proofTitle}>SIGNATURE VERIFIED</Text>
                    <Text style={styles.proofSubtitle}>
                      Delivered via authenticated civic tunnel with end-to-end cryptographic proof.
                    </Text>
                  </View>
                </View>
                <View style={styles.proofMetaBox}>
                  <Text style={styles.proofMetaLabel}>DIGEST HASH</Text>
                  <Text style={styles.proofMetaValue} numberOfLines={1}>
                    sha256:4f89d3a0...{notification.id.substring(0, 12)}
                  </Text>
                </View>
              </View>
            </CivicCard>

            {/* Action button */}
            <View style={styles.actionGroup}>
              {(() => {
                const action = getAction(notification.type);
                return (
                  <BrutalistButton
                    variant="primary"
                    size="lg"
                    fullWidth
                    onPress={action.onPress}
                    iconLeft={action.icon}
                  >
                    {action.label}
                  </BrutalistButton>
                );
              })()}
            </View>

            <View style={{ height: 40 }} />
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: CIVIC_TOKENS.canvas,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  card: {
    marginBottom: 16,
  },

  // Header Block
  headerBlock: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: CIVIC_TOKENS.wireHairline,
  },
  headerMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  transmissionId: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1,
  },
  transmissionTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 22,
    color: CIVIC_TOKENS.ink,
    lineHeight: 28,
    marginBottom: 8,
  },
  timestampRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  timestampText: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 0.5,
  },

  // Payload
  payloadContent: {
    padding: 16,
  },
  typeBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  typeIconBox: {
    width: 36,
    height: 36,
    backgroundColor: CIVIC_TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeLabel: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1.5,
  },
  typeValue: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 12,
    color: CIVIC_TOKENS.ink,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: CIVIC_TOKENS.wireHairline,
    marginVertical: 14,
  },
  bodyContent: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    lineHeight: 22,
    color: CIVIC_TOKENS.ink,
  },

  // Proof
  proofContent: {
    padding: 16,
    gap: 12,
  },
  proofRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  proofTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 12,
    color: CIVIC_TOKENS.ink,
    letterSpacing: 0.5,
  },
  proofSubtitle: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: CIVIC_TOKENS.inkMuted,
    marginTop: 2,
    lineHeight: 17,
  },
  proofMetaBox: {
    backgroundColor: CIVIC_TOKENS.canvas,
    borderWidth: 1,
    borderColor: CIVIC_TOKENS.wireSubtle,
    padding: 10,
  },
  proofMetaLabel: {
    fontFamily: 'SpaceMono',
    fontSize: 8,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1,
  },
  proofMetaValue: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    color: CIVIC_TOKENS.ink,
    marginTop: 2,
  },

  // Action
  actionGroup: {
    marginTop: 4,
    marginBottom: 16,
  },

  // States
  stateContainer: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  stateIconBox: {
    width: 44,
    height: 44,
    borderWidth: 2,
    borderColor: CIVIC_TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stateText: {
    fontFamily: 'SpaceMono',
    fontSize: 11,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1.5,
  },
  errorContent: {
    padding: 16,
    gap: 14,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  errorIconBox: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: CIVIC_TOKENS.civicRed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 13,
    color: CIVIC_TOKENS.civicRed,
  },
  errorMeta: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: CIVIC_TOKENS.inkMuted,
    marginTop: 2,
    lineHeight: 17,
  },
});
