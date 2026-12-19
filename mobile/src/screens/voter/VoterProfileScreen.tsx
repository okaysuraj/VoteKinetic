import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Bell, Fingerprint, History, Languages, LogOut, ShieldCheck } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/account';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { ListRow } from '../../components/ui/ListRow';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { Notice } from '../../components/ui/Details';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { COLORS, TYPE, navigationRole } from '../../theme';

export function VoterProfileScreen() {
  const navigation = useNavigation<any>();
  const { user, role, logout } = useAuth();
  const client = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [signOutError, setSignOutError] = useState('');
  const query = useQuery({ queryKey: ['profile', user?.uid], queryFn: () => userApi.getProfile(user!), enabled: !!user });
  const profile = query.data?.user || query.data;
  const displayName = profile?.displayName || user?.displayName || user?.email?.split('@')[0] || 'Your account';
  const update = useMutation({
    mutationFn: () => userApi.updateProfile(user!, { displayName: name.trim() }),
    onSuccess: () => { void client.invalidateQueries({ queryKey: ['profile'] }); setEditing(false); },
  });
  const menu = [
    { title: 'Account details', subtitle: 'Your identity and account reference', icon: ShieldCheck, screen: 'ProfileOverview' },
    { title: 'Verification status', subtitle: 'Check your email verification', icon: ShieldCheck, screen: 'VerificationStatus' },
    { title: 'Notifications', subtitle: 'Election updates and account alerts', icon: Bell, screen: 'NotificationsInbox' },
    { title: 'Security & sessions', subtitle: 'Manage your signed-in devices', icon: ShieldCheck, screen: 'SecuritySessionManagement' },
    { title: 'Biometrics', subtitle: 'Face ID or fingerprint settings', icon: Fingerprint, screen: 'BiometricSetup' },
    { title: 'Voting activity', subtitle: 'Review your account activity', icon: History, screen: 'VoterActivityLogs' },
    { title: 'Accessibility & language', subtitle: 'Make VoteKinetic work for you', icon: Languages, screen: 'AccessibilityLanguage' },
  ];
  return <Screen title="Profile" subtitle="A little about you. Everything in your control."
    bottom={<MobileBottomNav role={navigationRole(role)} currentScreen="VoterProfile" onNavigate={screen => navigation.navigate(screen)} />}>
    {query.isLoading ? <EmptyState loading title="Loading your profile…" /> : query.error
      ? <EmptyState title="Couldn’t load your profile" action="Try again" onAction={() => void query.refetch()} />
      : <Card>
        <View style={{ alignItems: 'center', gap: 12, paddingVertical: 8 }}>
          <View style={{ width: 76, height: 76, backgroundColor: COLORS.ink, borderWidth: 2, borderColor: COLORS.wire, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={[TYPE.largeTitle, { color: COLORS.paper }]}>{displayName.charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={[TYPE.title, { textAlign: 'center' }]}>{displayName}</Text>
          <Text selectable style={TYPE.secondary}>{profile?.email || user?.email}</Text>
        </View>
        <View style={{ height: 16 }} />
        {editing ? <View style={{ gap: 12 }}>
          <TextField label="Display name" value={name} onChangeText={setName} autoFocus maxLength={100} />
          {!!update.error && <Text accessibilityRole="alert" style={{ color: COLORS.civicRed }}>{update.error.message}</Text>}
          <Button loading={update.isPending} disabled={!name.trim()} onPress={() => update.mutate()}>Save name</Button>
          <Button variant="ghost" disabled={update.isPending} onPress={() => setEditing(false)}>Cancel</Button>
        </View> : <Button variant="secondary" onPress={() => { setName(displayName); setEditing(true); update.reset(); }}>Edit name</Button>}
        {!!profile?.createdAt && <Text style={[TYPE.caption, { textAlign: 'center', marginTop: 16 }]}>Member since {new Date(profile.createdAt).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</Text>}
      </Card>}
    <Card title="Account settings">{menu.map((item, index) => <ListRow key={item.screen} title={item.title} subtitle={item.subtitle}
      icon={<item.icon size={20} color={COLORS.civicBlue} />} onPress={() => navigation.navigate(item.screen)} last={index === menu.length - 1} />)}</Card>
    {!!signOutError && <Notice tone="error">{signOutError}</Notice>}
    <Button variant="ghost" iconLeft={<LogOut size={19} color={COLORS.civicBlue} />} onPress={() => {
      setSignOutError('');
      logout().catch(() => setSignOutError('Couldn’t sign out. Please try again.'));
    }}>Sign out</Button>
  </Screen>;
}
