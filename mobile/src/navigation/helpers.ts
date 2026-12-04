import type { RootStackParamList } from './types';

export function dashboardRoute(role: string | null): keyof RootStackParamList {
  if (role === 'SUPER_ADMIN') return 'SuperAdminDashboard';
  if (['ORG_ADMIN', 'ADMIN', 'ELECTION_ADMIN'].includes(role || '')) return 'ElectionAdminDashboard';
  return role === 'OBSERVER' ? 'ObserverDashboard' : 'VoterDashboard';
}

export function goBack(navigation: { canGoBack: () => boolean; goBack: () => void; getState: () => { routeNames: string[] }; navigate: (name: string) => void }) {
  if (navigation.canGoBack()) navigation.goBack();
  else navigation.navigate(navigation.getState().routeNames.includes('Home') ? 'Home' : 'Welcome');
}
