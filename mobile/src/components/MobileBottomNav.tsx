import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, Vote, ShieldCheck, User, Settings, Users, BarChart3, Eye, Building2, type LucideIcon } from 'lucide-react-native';
import { COLORS, FONTS } from '../theme';
import { MaterialSurface } from './ui/MaterialSurface';
import { PressableSurface } from './ui/PressableSurface';

type NavRole = 'voter' | 'admin' | 'super-admin' | 'observer';
type NavItem = { icon: LucideIcon; label: string; screen: string; matches?: string[] };
const NAV_CONFIGS: Record<NavRole, NavItem[]> = {
  voter: [
    { icon: Home, label: 'Overview', screen: 'VoterDashboard' },
    { icon: Vote, label: 'Elections', screen: 'ElectionsList', matches: ['ElectionDetails', 'Ballot', 'RankedChoiceBallot', 'VoteReview', 'ElectionResultsOverview'] },
    { icon: ShieldCheck, label: 'Security', screen: 'SecuritySessionManagement', matches: ['VoterActivityLogs', 'BiometricSetup'] },
    { icon: User, label: 'Profile', screen: 'VoterProfile', matches: ['ProfileOverview'] },
  ],
  admin: [
    { icon: Home, label: 'Overview', screen: 'ElectionAdminDashboard' },
    { icon: Vote, label: 'Elections', screen: 'ElectionsList', matches: ['CreateElectionBasicInfo', 'EditElection', 'ElectionDetails'] },
    { icon: Users, label: 'Voters', screen: 'VoterRegistry', matches: ['VoterImport'] },
    { icon: Settings, label: 'Settings', screen: 'OrganizationSettings', matches: ['OrganizationMembers'] },
  ],
  'super-admin': [
    { icon: Home, label: 'Platform', screen: 'SuperAdminDashboard' },
    { icon: Building2, label: 'Organizations', screen: 'OrganizationListSuperAdmin', matches: ['OrganizationDetailsSuperAdmin'] },
    { icon: ShieldCheck, label: 'Integrity', screen: 'InstitutionalIntegritySystem', matches: ['AuditLogsOverview', 'AdminActionLogs'] },
    { icon: Settings, label: 'System', screen: 'PlatformSettings', matches: ['PlatformSystemHealth'] },
  ],
  observer: [
    { icon: Eye, label: 'Overview', screen: 'ObserverDashboard' },
    { icon: Vote, label: 'Elections', screen: 'ElectionsList' },
    { icon: BarChart3, label: 'Ledger', screen: 'AuditLedger' },
    { icon: ShieldCheck, label: 'Audit logs', screen: 'AuditLogsOverview' },
  ],
};

export function MobileBottomNav({ role, currentScreen, onNavigate }: {
  role: NavRole; currentScreen: string; onNavigate: (screen: string) => void;
}) {
  const insets = useSafeAreaInsets();
  return <View style={[styles.position, { bottom: Math.max(insets.bottom, 12) }]}>
    <MaterialSurface style={styles.material}>
      <View style={styles.inner} accessibilityRole="tablist">
        {(NAV_CONFIGS[role] || NAV_CONFIGS.voter).map(({ icon: Icon, label, screen, matches }) => {
          const active = screen === currentScreen || !!matches?.includes(currentScreen);
          return <View key={screen} style={styles.item}>
            <PressableSurface onPress={() => { if (!active) onNavigate(screen); }} accessibilityRole="tab"
              accessibilityLabel={label} accessibilityState={{ selected: active }} style={[styles.tab, active && styles.active]}>
              <Icon size={22} strokeWidth={active ? 2.25 : 1.75} color={active ? COLORS.civicBlue : COLORS.inkSecondary} />
              <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text>
            </PressableSurface>
          </View>;
        })}
      </View>
    </MaterialSurface>
  </View>;
}

const styles = StyleSheet.create({
  position: { position: 'absolute', left: 16, right: 16, zIndex: 50, alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 6 },
  material: { borderRadius: 28, borderCurve: 'continuous', width: '100%', maxWidth: 620, borderWidth: 0.5, borderColor: 'rgba(209,209,214,0.45)' },
  inner: { flexDirection: 'row', alignItems: 'stretch', padding: 6 },
  item: { flex: 1 },
  tab: { alignItems: 'center', justifyContent: 'center', minHeight: 58, paddingVertical: 8, paddingHorizontal: 2, borderRadius: 22, gap: 4 },
  active: { backgroundColor: COLORS.blueTint },
  label: { ...FONTS.sansMedium, fontSize: 10, lineHeight: 14, textAlign: 'center', color: COLORS.inkSecondary },
  activeLabel: { color: COLORS.civicBlue, fontWeight: '600' },
});
