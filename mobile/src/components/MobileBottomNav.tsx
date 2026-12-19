import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Home,
  Vote,
  ShieldCheck,
  User,
  Settings,
  Users,
  BarChart3,
  Eye,
  Building2,
  type LucideIcon,
} from 'lucide-react-native';
import { BORDER, COLORS, FONTS, RADIUS, SHADOW } from '../theme';
import { PressableSurface } from './ui/PressableSurface';

type NavRole = 'voter' | 'admin' | 'super-admin' | 'observer';
type NavItem = { icon: LucideIcon; label: string; screen: string; matches?: string[] };

const NAV_CONFIGS: Record<NavRole, NavItem[]> = {
  voter: [
    { icon: Home, label: 'Overview', screen: 'VoterDashboard' },
    {
      icon: Vote,
      label: 'Elections',
      screen: 'ElectionsList',
      matches: ['ElectionDetails', 'Ballot', 'RankedChoiceBallot', 'VoteReview', 'ElectionResultsOverview'],
    },
    {
      icon: ShieldCheck,
      label: 'Security',
      screen: 'SecuritySessionManagement',
      matches: ['VoterActivityLogs', 'BiometricSetup'],
    },
    { icon: User, label: 'Profile', screen: 'VoterProfile', matches: ['ProfileOverview'] },
  ],
  admin: [
    { icon: Home, label: 'Overview', screen: 'ElectionAdminDashboard' },
    {
      icon: Vote,
      label: 'Elections',
      screen: 'ElectionsList',
      matches: ['CreateElectionBasicInfo', 'EditElection', 'ElectionDetails'],
    },
    { icon: Users, label: 'Voters', screen: 'VoterRegistry', matches: ['VoterImport'] },
    { icon: Settings, label: 'Settings', screen: 'OrganizationSettings', matches: ['OrganizationMembers'] },
  ],
  'super-admin': [
    { icon: Home, label: 'Platform', screen: 'SuperAdminDashboard' },
    {
      icon: Building2,
      label: 'Orgs',
      screen: 'OrganizationListSuperAdmin',
      matches: ['OrganizationDetailsSuperAdmin'],
    },
    {
      icon: ShieldCheck,
      label: 'Integrity',
      screen: 'InstitutionalIntegritySystem',
      matches: ['AuditLogsOverview', 'AdminActionLogs'],
    },
    { icon: Settings, label: 'System', screen: 'PlatformSettings', matches: ['PlatformSystemHealth'] },
  ],
  observer: [
    { icon: Eye, label: 'Overview', screen: 'ObserverDashboard' },
    { icon: Vote, label: 'Elections', screen: 'ElectionsList' },
    { icon: BarChart3, label: 'Ledger', screen: 'AuditLedger' },
    { icon: ShieldCheck, label: 'Audit logs', screen: 'AuditLogsOverview' },
  ],
};

export function MobileBottomNav({
  role,
  currentScreen,
  onNavigate,
}: {
  role: NavRole;
  currentScreen: string;
  onNavigate: (screen: string) => void;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.position, { bottom: Math.max(insets.bottom, 10) }]}>
      <View style={styles.bar}>
        <View style={styles.inner} accessibilityRole="tablist">
          {(NAV_CONFIGS[role] || NAV_CONFIGS.voter).map(({ icon: Icon, label, screen, matches }) => {
            const active = screen === currentScreen || !!matches?.includes(currentScreen);
            return (
              <View key={screen} style={styles.item}>
                <PressableSurface
                  onPress={() => {
                    if (!active) onNavigate(screen);
                  }}
                  pressOffset={1}
                  accessibilityRole="tab"
                  accessibilityLabel={label}
                  accessibilityState={{ selected: active }}
                  style={[styles.tab, active && styles.active]}
                >
                  <Icon
                    size={20}
                    strokeWidth={active ? 2.5 : 2}
                    color={active ? COLORS.paper : COLORS.ink}
                  />
                  <Text style={[styles.label, active && styles.activeLabel]} numberOfLines={1}>
                    {label}
                  </Text>
                </PressableSurface>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  position: {
    position: 'absolute',
    left: 12,
    right: 12,
    zIndex: 50,
    alignItems: 'center',
  },
  bar: {
    width: '100%',
    maxWidth: 620,
    backgroundColor: COLORS.paper,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    ...SHADOW.md,
  },
  inner: { flexDirection: 'row', alignItems: 'stretch', padding: 4, gap: 4 },
  item: { flex: 1 },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 54,
    paddingVertical: 6,
    paddingHorizontal: 2,
    borderRadius: RADIUS.small,
    gap: 3,
  },
  active: {
    backgroundColor: COLORS.ink,
  },
  label: {
    ...FONTS.monoBold,
    fontSize: 9,
    lineHeight: 12,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    textAlign: 'center',
    color: COLORS.inkSecondary,
  },
  activeLabel: {
    color: COLORS.paper,
  },
});
