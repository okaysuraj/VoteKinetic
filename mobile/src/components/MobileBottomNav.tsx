import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  LayoutDashboard,
  Vote,
  ShieldCheck,
  User,
  Home,
  Settings,
  Users,
  BarChart3,
  Eye,
} from 'lucide-react-native';
import { CIVIC_TOKENS } from '../fonts/loadFonts';

type NavRole = 'voter' | 'admin' | 'super-admin' | 'observer';

interface NavItem {
  icon: (props: { size: number; color: string }) => React.ReactNode;
  label: string;
  screen: string;
  matchScreens?: string[];
}

const NAV_CONFIGS: Record<NavRole, NavItem[]> = {
  voter: [
    {
      icon: (p) => <LayoutDashboard {...p} />,
      label: 'Dashboard',
      screen: 'VoterDashboard',
      matchScreens: ['VoterDashboard'],
    },
    {
      icon: (p) => <Vote {...p} />,
      label: 'Ballots',
      screen: 'ElectionsList',
      matchScreens: ['ElectionsList', 'ElectionDetails', 'Ballot', 'VoteReview'],
    },
    {
      icon: (p) => <ShieldCheck {...p} />,
      label: 'Security',
      screen: 'SecuritySessionManagement',
      matchScreens: ['SecuritySessionManagement', 'VoterActivityLogs', 'BiometricSetup'],
    },
    {
      icon: (p) => <User {...p} />,
      label: 'Profile',
      screen: 'VoterProfile',
      matchScreens: ['VoterProfile', 'ProfileOverview'],
    },
  ],
  admin: [
    {
      icon: (p) => <Home {...p} />,
      label: 'Console',
      screen: 'ElectionAdminDashboard',
      matchScreens: ['ElectionAdminDashboard'],
    },
    {
      icon: (p) => <Vote {...p} />,
      label: 'Elections',
      screen: 'ElectionsList',
      matchScreens: ['ElectionsList', 'CreateElectionBasicInfo', 'EditElection'],
    },
    {
      icon: (p) => <Users {...p} />,
      label: 'Voters',
      screen: 'VoterRegistry',
      matchScreens: ['VoterRegistry', 'ManualAddVoter', 'ImportVotersUpload'],
    },
    {
      icon: (p) => <Settings {...p} />,
      label: 'Settings',
      screen: 'OrganizationSettings',
      matchScreens: ['OrganizationSettings', 'OrganizationMembers'],
    },
  ],
  'super-admin': [
    {
      icon: (p) => <LayoutDashboard {...p} />,
      label: 'Platform',
      screen: 'SuperAdminDashboard',
      matchScreens: ['SuperAdminDashboard'],
    },
    {
      icon: (p) => <Vote {...p} />,
      label: 'Orgs',
      screen: 'OrganizationListSuperAdmin',
      matchScreens: ['OrganizationListSuperAdmin', 'CreateOrganizationSuperAdmin'],
    },
    {
      icon: (p) => <ShieldCheck {...p} />,
      label: 'Integrity',
      screen: 'InstitutionalIntegritySystem',
      matchScreens: ['InstitutionalIntegritySystem', 'AuditLogsOverview', 'AdminActionLogs'],
    },
    {
      icon: (p) => <Settings {...p} />,
      label: 'System',
      screen: 'PlatformSettings',
      matchScreens: ['PlatformSettings', 'PlatformSystemHealth'],
    },
  ],
  observer: [
    {
      icon: (p) => <LayoutDashboard {...p} />,
      label: 'Audits',
      screen: 'ObserverDashboard',
      matchScreens: ['ObserverDashboard'],
    },
    {
      icon: (p) => <Vote {...p} />,
      label: 'Elections',
      screen: 'ElectionsList',
      matchScreens: ['ElectionsList'],
    },
    {
      icon: (p) => <BarChart3 {...p} />,
      label: 'Tally',
      screen: 'AuditLedger',
      matchScreens: ['AuditLedger'],
    },
    {
      icon: (p) => <Eye {...p} />,
      label: 'Ledger',
      screen: 'AuditLogsOverview',
      matchScreens: ['AuditLogsOverview'],
    },
  ],
};

interface MobileBottomNavProps {
  role: NavRole;
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  role,
  currentScreen,
  onNavigate,
}) => {
  const insets = useSafeAreaInsets();
  const items = NAV_CONFIGS[role] || NAV_CONFIGS.voter;

  const isActive = (item: NavItem) => {
    const screens = item.matchScreens || [item.screen];
    return screens.includes(currentScreen);
  };

  return (
    <View style={[styles.nav, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <View style={styles.inner}>
        {items.map((item) => {
          const active = isActive(item);
          return (
            <TouchableOpacity
              key={item.screen}
              onPress={() => onNavigate(item.screen)}
              style={[
                styles.tab,
                active ? styles.tabActive : styles.tabInactive,
              ]}
              activeOpacity={0.7}
            >
              <View style={styles.iconWrap}>
                {item.icon({
                  size: 18,
                  color: active ? CIVIC_TOKENS.paper : CIVIC_TOKENS.ink,
                })}
              </View>
              <Text
                style={[
                  styles.label,
                  { color: active ? CIVIC_TOKENS.paper : CIVIC_TOKENS.ink },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  nav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: CIVIC_TOKENS.paper,
    borderTopWidth: 2,
    borderTopColor: CIVIC_TOKENS.ink,
    zIndex: 50,
  },
  inner: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingTop: 6,
  },
  tab: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderWidth: 1,
  },
  tabActive: {
    backgroundColor: CIVIC_TOKENS.ink,
    borderColor: CIVIC_TOKENS.ink,
  },
  tabInactive: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },
  iconWrap: {
    flexShrink: 0,
  },
  label: {
    fontFamily: 'SpaceMono-Bold',
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 2,
  },
});
