import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { MailCheck } from 'lucide-react-native';
import { sendEmailVerification } from 'firebase/auth';
import { auth } from '../../firebase';
import { useAuth } from '../../context/AuthContext';
import { dashboardRoute } from '../../navigation/helpers';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Button } from '../../components/ui/Button';
import { Notice } from '../../components/ui/Details';
import { COLORS } from '../../theme';

export function EmailVerificationScreen() {
  const navigation = useNavigation<any>();
  const { user, role } = useAuth();
  const [verified, setVerified] = useState(!!user?.emailVerified);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const check = async (send = false) => {
    if (!auth.currentUser) { setError('Sign in to verify your email address.'); return; }
    setBusy(true); setError(''); setMessage('');
    try {
      if (send) { await sendEmailVerification(auth.currentUser); setMessage('Verification email sent. Check your inbox and spam folder.'); }
      else { await auth.currentUser.reload(); setVerified(auth.currentUser.emailVerified); if (!auth.currentUser.emailVerified) setMessage('Your email hasn’t been verified yet. Open the link in your inbox, then check again.'); }
    } catch (err: any) { setError(err.message || 'Couldn’t complete this request.'); } finally { setBusy(false); }
  };
  return <Screen title={verified ? 'Email verified.' : 'Let’s confirm your email.'} subtitle={user?.email || 'Verify the address on your account.'} onBack={() => goBack(navigation)}>
    <StatusHero tone={verified ? 'success' : 'info'} icon={<MailCheck size={38} color={verified ? COLORS.civicGreen : COLORS.civicBlue} />}
      title={verified ? 'You’re all set.' : 'Look out for a link.'} message={verified ? 'Your account’s email address has been confirmed.' : 'Open the verification link in your email, then return here to check your status.'} />
    {verified ? <Button size="lg" onPress={() => navigation.navigate(dashboardRoute(role))}>Continue</Button> : <>
      <Button size="lg" loading={busy} onPress={() => void check()}>I’ve verified my email</Button>
      <Button variant="secondary" disabled={busy} onPress={() => void check(true)}>Send verification email</Button>
    </>}
    {!!message && <Notice>{message}</Notice>}{!!error && <Notice tone="error">{error}</Notice>}
  </Screen>;
}
