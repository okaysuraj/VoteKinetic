import { RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Activity,
  Bell,
  Building2,
  CalendarClock,
  ChartNoAxesCombined,
  ClipboardList,
  FileClock,
  FileSpreadsheet,
  Radio,
  Settings,
  ShieldCheck,
  UserRound,
  Users,
  Vote,
} from 'lucide-react-native';
import { useAdminDashboard } from '../hooks/useAdmin';
import { MobileBottomNav } from './MobileBottomNav';
import { Screen } from './ui/Screen';
import { Card } from './ui/Card';
import { ListRow } from './ui/ListRow';
import { EmptyState } from './ui/EmptyState';
import { Button } from './ui/Button';
import { BORDER, COLORS, RADIUS, SHADOW, TYPE } from '../theme';

const configurations = {
  admin: {
    title: 'Election workspace',
    subtitle: 'Bring your organization’s next decision to life.',
    role: 'admin',
    screen: 'ElectionAdminDashboard',
    metrics: [
      { key: 'activeElections', label: 'Open elections' },
      { key: 'totalVoters', label: 'Registered voters' },
    ],
    actions: [
      { title: 'Manage elections', subtitle: 'Schedules, candidates, and ballots', icon: Vote, screen: 'ElectionsList' },
      { title: 'Voter registry', subtitle: 'Review and manage eligible voters', icon: Users, screen: 'VoterRegistry' },
      { title: 'Import voters', subtitle: 'Add your voter list from a CSV', icon: FileSpreadsheet, screen: 'VoterImport' },
      { title: 'Turnout analytics', subtitle: 'See how participation is progressing', icon: ChartNoAxesCombined, screen: 'TurnoutAnalytics' },
      { title: 'Send an announcement', subtitle: 'Keep your voters informed', icon: Radio, screen: 'Broadcast' },
      { title: 'Schedule reminders', subtitle: 'Help people find time to vote', icon: CalendarClock, screen: 'ReminderScheduling' },
      { title: 'Organization settings', subtitle: 'Members, permissions, and preferences', icon: Settings, screen: 'OrganizationSettings' },
    ],
  },
  observer: {
    title: 'Election oversight',
    subtitle: 'A clear view of participation and election records.',
    role: 'observer',
    screen: 'ObserverDashboard',
    metrics: [
      { key: 'totalElections', label: 'Elections' },
      { key: 'totalVotes', label: 'Votes recorded' },
    ],
    actions: [
      { title: 'Browse elections', subtitle: 'Review elections and published results', icon: Vote, screen: 'ElectionsList' },
      { title: 'Election ledger', subtitle: 'Inspect recorded election events', icon: ClipboardList, screen: 'AuditLedger' },
      { title: 'Audit logs', subtitle: 'Follow administrative activity', icon: FileClock, screen: 'AuditLogsOverview' },
    ],
  },
  'super-admin': {
    title: 'Platform overview',
    subtitle: 'Your organizations and elections at a glance.',
    role: 'super-admin',
    screen: 'SuperAdminDashboard',
    metrics: [
      { key: 'totalOrganizations', label: 'Organizations' },
      { key: 'totalElections', label: 'Elections' },
      { key: 'totalUsers', label: 'Members' },
      { key: 'totalVotes', label: 'Votes recorded' },
    ],
    actions: [
      { title: 'Platform metrics & usage', subtitle: 'Live KPIs, billing totals, and organization reach', icon: ChartNoAxesCombined, screen: 'GlobalMetrics' },
      { title: 'Organizations', subtitle: 'Manage organizations on your platform', icon: Building2, screen: 'OrganizationListSuperAdmin' },
      { title: 'Voter registry', subtitle: 'Review registered voters', icon: Users, screen: 'VoterRegistry' },
      { title: 'Election integrity', subtitle: 'Review safeguards and audit records', icon: ShieldCheck, screen: 'InstitutionalIntegritySystem' },
      { title: 'System health', subtitle: 'Monitor platform services', icon: Activity, screen: 'PlatformSystemHealth' },
      { title: 'Platform settings', subtitle: 'Configure your platform', icon: Settings, screen: 'PlatformSettings' },
    ],
  },
} as const;

export function ManagementDashboard({ mode }: { mode: keyof typeof configurations }) {
  const navigation = useNavigation<any>();
  const { metrics, recentAlerts, loading, error, refresh, refreshing } = useAdminDashboard();
  const config = configurations[mode];
  return (
    <Screen
      title={config.title}
      subtitle={config.subtitle}
      actions={[
        { iconNode: <Bell size={20} color={COLORS.ink} />, label: 'Notifications', onPress: () => navigation.navigate('NotificationsInbox') },
        { iconNode: <UserRound size={20} color={COLORS.ink} />, label: 'Your profile', onPress: () => navigation.navigate('VoterProfile') },
      ]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => void refresh()} tintColor={COLORS.civicBlue} />}
      bottom={<MobileBottomNav role={config.role} currentScreen={config.screen} onNavigate={screen => navigation.navigate(screen)} />}
    >
      {loading ? (
        <EmptyState loading title="Loading your workspace…" />
      ) : error ? (
        <Card>
          <EmptyState title="Couldn’t load the overview" message={error} action="Try again" onAction={() => void refresh()} />
        </Card>
      ) : (
        <View style={styles.metrics}>
          {config.metrics.map(metric => (
            <View key={metric.key} style={styles.metric}>
              <Text style={[TYPE.label, { color: COLORS.inkSecondary }]}>{metric.label}</Text>
              <Text style={TYPE.largeTitle}>
                {(metrics as unknown as Record<string, number> | undefined)?.[metric.key]?.toLocaleString() ?? '—'}
              </Text>
            </View>
          ))}
        </View>
      )}
      {mode === 'admin' && (
        <Button size="lg" variant="civic" onPress={() => navigation.navigate('CreateElectionBasicInfo')}>
          Create an election
        </Button>
      )}
      <Card title={mode === 'observer' ? 'Observer tools' : 'Your workspace'}>
        {config.actions.map((item, index) => (
          <ListRow
            key={item.screen}
            title={item.title}
            subtitle={item.subtitle}
            icon={<item.icon size={19} color={COLORS.civicBlue} />}
            onPress={() => navigation.navigate(item.screen)}
            last={index === config.actions.length - 1}
          />
        ))}
      </Card>
      {mode === 'super-admin' && !loading && !error && (
        <Card title="Recent alerts">
          {recentAlerts.length ? (
            recentAlerts.slice(0, 4).map((alert: any, index: number) => (
              <ListRow
                key={alert.id || index}
                title={alert.action || alert.title || 'Platform alert'}
                subtitle={alert.createdAt ? new Date(alert.createdAt).toLocaleString() : undefined}
                last={index === Math.min(recentAlerts.length, 4) - 1}
              />
            ))
          ) : (
            <Text style={TYPE.secondary}>No recent alerts to show.</Text>
          )}
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  metrics: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  metric: {
    flexGrow: 1,
    flexBasis: '45%',
    backgroundColor: COLORS.paper,
    padding: 16,
    gap: 8,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    ...SHADOW.md,
  },
});
