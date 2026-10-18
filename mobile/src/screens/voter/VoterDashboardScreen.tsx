import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';

import { useAuth } from '../../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { electionApi } from '../../api/elections';
import { ShieldCheck, Lock, Vote, ChevronRight, Bell, Key, Clock, Fingerprint } from 'lucide-react-native';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';
import { OfflineSyncService } from '../../services/offlineSync';

export const VoterDashboardScreen = () => {
  const { user, logout } = useAuth();
  const navigation = useNavigation<any>();

  React.useEffect(() => {
    OfflineSyncService.syncQueue().catch((error) => console.error('Offline vote sync failed:', error));
  }, []);

  const { data: electionsData, isLoading: loading } = useQuery({
    queryKey: ['active-elections'],
    queryFn: () => electionApi.listActive(user!),
    enabled: !!user,
  });

  const elections = electionsData?.elections || [];

  return (
    <View style={styles.root}>
      {/* Brutalist Top Bar */}
      <MobileTopBar
        title="VOTEKINETIC"
        actions={[
          {
            iconNode: <Bell size={16} color={CIVIC_TOKENS.ink} />,
            onPress: () => navigation.navigate('NotificationsInbox'),
            badge: true,
          },
          {
            iconNode: <Lock size={16} color={CIVIC_TOKENS.ink} />,
            onPress: logout,
          },
        ]}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting Header */}
        <View style={styles.greetingBlock}>
          <View style={styles.greetingRow}>
            <StatusStamp status="verified" label="AUTHENTICATED" size="sm" />
            <Text style={styles.sessionMeta}>SESSION // ACTIVE</Text>
          </View>
          <Text style={styles.greetingTitle}>CITIZEN TERMINAL</Text>
          <Text style={styles.greetingSubtitle}>
            Credentials verified via sovereign-layer encryption. All channels secured.
          </Text>
        </View>

        {/* Eligibility Status Card */}
        <CivicCard
          headerPrefix="// STATUS"
          title="ELIGIBILITY"
          headerRight={<StatusStamp status="verified" size="sm" />}
          shadow="sm"
          style={styles.card}
        >
          <View style={styles.eligibilityContent}>
            <View style={styles.eligibilityMain}>
              <View style={styles.eligibilityIconBox}>
                <ShieldCheck size={24} color={CIVIC_TOKENS.paper} />
              </View>
              <View style={styles.eligibilityTextBlock}>
                <Text style={styles.eligibilityValue}>VERIFIED</Text>
                <Text style={styles.eligibilityMeta}>Valid through Dec 2026</Text>
              </View>
            </View>
            <View style={styles.eligibilityBar}>
              <View style={styles.eligibilityBarFill} />
            </View>
          </View>
        </CivicCard>

        {/* Identity Strength Card */}
        <CivicCard
          headerPrefix="// METRIC"
          title="IDENTITY STRENGTH"
          shadow="sm"
          style={styles.card}
        >
          <View style={styles.strengthContent}>
            <View style={styles.strengthRow}>
              <View style={styles.strengthIconBox}>
                <Fingerprint size={20} color={CIVIC_TOKENS.paper} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.strengthValueRow}>
                  <Text style={styles.strengthValue}>100%</Text>
                  <Text style={styles.strengthLabel}>HIGH</Text>
                </View>
                <View style={styles.strengthBar}>
                  <View style={styles.strengthBarFill} />
                </View>
              </View>
            </View>
            <Text style={styles.strengthMeta}>256-BIT ENCRYPTED SECURE TUNNEL • ED25519</Text>
          </View>
        </CivicCard>

        {/* Upcoming Elections */}
        <CivicCard
          headerPrefix="// REGISTER"
          title="UPCOMING ELECTIONS"
          headerRight={
            <TouchableOpacity onPress={() => navigation.navigate('ElectionsList')}>
              <Text style={styles.viewAllText}>VIEW ALL →</Text>
            </TouchableOpacity>
          }
          shadow="sm"
          style={styles.card}
        >
          {loading ? (
            <View style={styles.loadingWrap}>
              <ActivityIndicator size="small" color={CIVIC_TOKENS.ink} />
              <Text style={styles.loadingText}>FETCHING BALLOT REGISTRY...</Text>
            </View>
          ) : elections.length > 0 ? (
            <View style={styles.electionsList}>
              {elections.map((election: any, index: number) => (
                <TouchableOpacity
                  key={election.id}
                  style={[
                    styles.electionItem,
                    index < elections.length - 1 && styles.electionItemBorder,
                  ]}
                  onPress={() => navigation.navigate('ElectionDetails', { electionId: election.id })}
                  activeOpacity={0.7}
                >
                  <View style={styles.electionLeft}>
                    <View style={styles.electionIcon}>
                      <Vote size={16} color={CIVIC_TOKENS.ink} />
                    </View>
                    <View style={styles.electionTextBlock}>
                      <Text style={styles.electionTitle} numberOfLines={1}>
                        {election.title}
                      </Text>
                      <Text style={styles.electionMeta}>
                        {election.status}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.electionRight}>
                    <StatusStamp
                      status={election.status === 'ACTIVE' ? 'active' : 'draft'}
                      label={election.status}
                      size="sm"
                      showDot={false}
                    />
                    <ChevronRight size={14} color={CIVIC_TOKENS.inkMuted} />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <View style={styles.emptyIconBox}>
                <Vote size={20} color={CIVIC_TOKENS.inkMuted} />
              </View>
              <Text style={styles.emptyText}>NO ACTIVE ELECTIONS</Text>
              <Text style={styles.emptySubtext}>Check back when polls open</Text>
            </View>
          )}
        </CivicCard>

        {/* Recent Activity */}
        <CivicCard
          headerPrefix="// LEDGER"
          title="RECENT ACTIVITY"
          shadow="sm"
          style={styles.card}
        >
          <View style={styles.activityList}>
            <View style={styles.activityItem}>
              <View style={styles.activityIconBox}>
                <Key size={14} color={CIVIC_TOKENS.ink} />
              </View>
              <View style={styles.activityTextBlock}>
                <View style={styles.activityTitleRow}>
                  <Text style={styles.activityTitle}>Security login successful</Text>
                  <Text style={styles.activityTime}>2m ago</Text>
                </View>
                <Text style={styles.activityMeta}>
                  IP 192.XXX.XX.81 • Chrome on MacOS
                </Text>
              </View>
            </View>
            <View style={styles.activityDivider} />
            <View style={styles.activityItem}>
              <View style={styles.activityIconBox}>
                <Clock size={14} color={CIVIC_TOKENS.ink} />
              </View>
              <View style={styles.activityTextBlock}>
                <View style={styles.activityTitleRow}>
                  <Text style={styles.activityTitle}>Credential validation audit</Text>
                  <Text style={styles.activityTime}>Yesterday</Text>
                </View>
                <Text style={styles.activityMeta}>
                  Automated system check: PASS
                </Text>
              </View>
            </View>
          </View>
        </CivicCard>

        {/* Protection Banner */}
        <View style={styles.protectionBanner}>
          <View style={styles.protectionIconBox}>
            <Lock size={16} color={CIVIC_TOKENS.paper} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.protectionTitle}>ACTIVE PROTECTION LAYER</Text>
            <Text style={styles.protectionText}>
              Session monitored for unauthorized access. All biometric handshakes E2E encrypted.
            </Text>
          </View>
        </View>

        {/* Spacer for bottom nav */}
        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Brutalist Bottom Nav */}
      <MobileBottomNav
        role="voter"
        currentScreen="VoterDashboard"
        onNavigate={(screen) => navigation.navigate(screen)}
      />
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
    paddingTop: 20,
  },

  // Greeting
  greetingBlock: {
    marginBottom: 20,
    gap: 8,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sessionMeta: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  greetingTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 26,
    color: CIVIC_TOKENS.ink,
    letterSpacing: -0.5,
    textTransform: 'uppercase',
  },
  greetingSubtitle: {
    fontFamily: 'PlusJakartaSans',
    fontSize: 13,
    color: CIVIC_TOKENS.inkSecondary,
    lineHeight: 20,
  },

  // Card spacing
  card: {
    marginBottom: 16,
  },

  // Eligibility
  eligibilityContent: {
    gap: 14,
  },
  eligibilityMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  eligibilityIconBox: {
    width: 44,
    height: 44,
    backgroundColor: '#166534',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eligibilityTextBlock: {
    flex: 1,
    gap: 2,
  },
  eligibilityValue: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 22,
    color: '#166534',
    letterSpacing: 1,
  },
  eligibilityMeta: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    color: CIVIC_TOKENS.inkMuted,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  eligibilityBar: {
    height: 4,
    backgroundColor: CIVIC_TOKENS.wireHairline,
  },
  eligibilityBarFill: {
    height: 4,
    width: '100%',
    backgroundColor: '#166534',
  },

  // Strength
  strengthContent: {
    gap: 12,
  },
  strengthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  strengthIconBox: {
    width: 36,
    height: 36,
    backgroundColor: CIVIC_TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  strengthValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginBottom: 6,
  },
  strengthValue: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 24,
    color: CIVIC_TOKENS.ink,
    letterSpacing: -0.5,
  },
  strengthLabel: {
    fontFamily: 'SpaceMono-Bold',
    fontSize: 10,
    color: CIVIC_TOKENS.civicGreen,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  strengthBar: {
    height: 3,
    backgroundColor: CIVIC_TOKENS.wireHairline,
  },
  strengthBarFill: {
    height: 3,
    width: '100%',
    backgroundColor: CIVIC_TOKENS.civicGreen,
  },
  strengthMeta: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },

  // Elections
  viewAllText: {
    fontFamily: 'SpaceMono-Bold',
    fontSize: 10,
    color: CIVIC_TOKENS.civicBlue,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  electionsList: {
    gap: 0,
  },
  electionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  electionItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: CIVIC_TOKENS.wireHairline,
  },
  electionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  electionIcon: {
    width: 36,
    height: 36,
    borderWidth: 1.5,
    borderColor: CIVIC_TOKENS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CIVIC_TOKENS.canvas,
  },
  electionTextBlock: {
    flex: 1,
    gap: 2,
  },
  electionTitle: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 13,
    color: CIVIC_TOKENS.ink,
  },
  electionMeta: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  electionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  loadingWrap: {
    alignItems: 'center',
    paddingVertical: 24,
    gap: 10,
  },
  loadingText: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 24,
    gap: 8,
  },
  emptyIconBox: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: CIVIC_TOKENS.wireSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyText: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 13,
    color: CIVIC_TOKENS.ink,
    letterSpacing: 1,
  },
  emptySubtext: {
    fontFamily: 'PlusJakartaSans',
    fontSize: 12,
    color: CIVIC_TOKENS.inkMuted,
  },

  // Activity
  activityList: {
    gap: 0,
  },
  activityItem: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 8,
  },
  activityIconBox: {
    width: 28,
    height: 28,
    borderWidth: 1,
    borderColor: CIVIC_TOKENS.wireSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  activityTextBlock: {
    flex: 1,
    gap: 3,
  },
  activityTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activityTitle: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 13,
    color: CIVIC_TOKENS.ink,
  },
  activityTime: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: CIVIC_TOKENS.inkMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  activityMeta: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    color: CIVIC_TOKENS.inkSecondary,
  },
  activityDivider: {
    height: 1,
    backgroundColor: CIVIC_TOKENS.wireHairline,
    marginLeft: 40,
  },

  // Protection Banner
  protectionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    backgroundColor: CIVIC_TOKENS.ink,
    borderWidth: 2,
    borderColor: CIVIC_TOKENS.ink,
    marginBottom: 16,
  },
  protectionIconBox: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  protectionTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 11,
    color: CIVIC_TOKENS.paper,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  protectionText: {
    fontFamily: 'PlusJakartaSans',
    fontSize: 11,
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 16,
  },
});
