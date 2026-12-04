import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { UserRound } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { DetailRow, Notice } from '../../components/ui/Details';
import { humanize } from '../../utils/format';
import { COLORS, FONTS } from '../../theme';

export function ProfileOverviewScreen() {
  const navigation = useNavigation<any>();
  const { user, role } = useAuth();
  const [message, setMessage] = useState('');
  return <Screen title="Account details" subtitle="The account you use across VoteKinetic." onBack={() => goBack(navigation)}>
    <StatusHero icon={<UserRound size={36} color={COLORS.civicBlue} />} title={user?.displayName || user?.email?.split('@')[0] || 'Your account'} message={humanize(role || 'VOTER')} />
    <Card title="Your details"><DetailRow label="Email address" value={user?.email} /><DetailRow label="Email verification" value={user?.emailVerified ? 'Verified' : 'Not yet verified'} /></Card>
    <Card title="Account reference"><Text selectable style={{ ...FONTS.mono, color: COLORS.ink, fontSize: 13, lineHeight: 21 }}>{user?.uid}</Text>
      <Button variant="ghost" disabled={!user?.uid} onPress={async () => { try { await Clipboard.setStringAsync(user!.uid); setMessage('Account reference copied.'); } catch { setMessage('Couldn’t copy your reference. Please try again.'); } }}>Copy reference</Button></Card>
    <Button onPress={() => navigation.navigate('VoterProfile')}>Edit your profile</Button>
    {!!message && <Notice>{message}</Notice>}
  </Screen>;
}
