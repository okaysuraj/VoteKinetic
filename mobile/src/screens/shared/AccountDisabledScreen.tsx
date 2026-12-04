import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { UserRoundX } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Notice } from '../../components/ui/Details';
import { COLORS, TYPE } from '../../theme';

export function AccountDisabledScreen() {
  const navigation = useNavigation<any>();
  const { user, logout } = useAuth();
  const [error, setError] = useState('');
  return <Screen title="Your account is on hold." onBack={navigation.canGoBack() ? () => goBack(navigation) : undefined}>
    <StatusHero tone="warning" icon={<UserRoundX size={38} color={COLORS.civicAmber} />} title="Access is temporarily unavailable." message="An administrator has disabled this account. You won’t be able to cast votes while the hold is active." />
    <Card title="What you can do"><Text style={TYPE.body}>Contact your organization’s administrator and ask them to review the account associated with {user?.email || 'your email address'}.</Text>
      <Text style={[TYPE.secondary, { marginTop: 12 }]}>Only your organization can confirm why access was changed and whether it can be restored.</Text></Card>
    <Button onPress={() => { void logout().catch(() => setError('Couldn’t sign out. Please try again.')); }}>Sign out</Button>
    {!!error && <Notice tone="error">{error}</Notice>}
  </Screen>;
}
