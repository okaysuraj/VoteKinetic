import { goBack } from '../../navigation/helpers';
import { useNavigation } from '@react-navigation/native';
import { MailCheck } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Card } from '../../components/ui/Card';
import { DetailRow, Notice } from '../../components/ui/Details';
import { Button } from '../../components/ui/Button';
import { COLORS } from '../../theme';

export function VerificationStatusScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const verified = !!user?.emailVerified;
  return <Screen title="Verification status" subtitle="A clear view of your account’s verification." onBack={() => goBack(navigation)}>
    <StatusHero icon={<MailCheck size={38} color={verified ? COLORS.civicGreen : COLORS.civicBlue} />} tone={verified ? 'success' : 'info'}
      title={verified ? 'Email confirmed.' : 'One more step.'} message={verified ? 'Your account’s email address has been verified.' : 'Confirm your email address to keep your account details up to date.'} />
    <Card title="Account"><DetailRow label="Email" value={user?.email} /><DetailRow label="Verification" value={verified ? 'Verified' : 'Not yet verified'} /></Card>
    <Notice>Email verification confirms your address. Eligibility to vote is determined separately for each election.</Notice>
    {!verified && <Button onPress={() => navigation.navigate('EmailVerification')}>Verify email address</Button>}
    <Button variant="secondary" onPress={() => navigation.navigate('ElectionsList')}>Browse elections</Button>
    {verified && <Button variant="ghost" onPress={() => navigation.navigate('IdentityVerified')}>View verified account</Button>}
  </Screen>;
}
