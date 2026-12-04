import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Platform } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Fingerprint } from 'lucide-react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { useAuth } from '../../context/AuthContext';
import { dashboardRoute } from '../../navigation/helpers';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Button } from '../../components/ui/Button';
import { Notice } from '../../components/ui/Details';
import { COLORS } from '../../theme';

export function BiometricUnlockScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { role, logout } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const unlock = async () => {
    setBusy(true); setError('');
    try {
      if (Platform.OS === 'web' || !await LocalAuthentication.hasHardwareAsync() || !await LocalAuthentication.isEnrolledAsync()) {
        setError('Biometric unlock isn’t available on this device. Sign in again with your account password.'); return;
      }
      const result = await LocalAuthentication.authenticateAsync({ promptMessage: 'Unlock VoteKinetic', fallbackLabel: 'Use device passcode', disableDeviceFallback: false });
      if (result.success) navigation.replace(params?.nextScreen || dashboardRoute(role), params?.nextParams);
      else setError('Unlock didn’t complete. Try again or sign in with your password.');
    } catch (err: any) { setError(err.message || 'Couldn’t unlock your session.'); } finally { setBusy(false); }
  };
  return <Screen title="Welcome back." subtitle="Confirm it’s you to continue." onBack={() => goBack(navigation)}>
    <StatusHero icon={<Fingerprint size={42} color={COLORS.civicBlue} />} title="Your account. Your device." message="Use your device’s biometric check or return to account sign-in." />
    <Button size="lg" loading={busy} onPress={unlock}>Unlock</Button>
    <Button variant="ghost" disabled={busy} onPress={() => { void logout().catch(() => setError('Couldn’t sign out. Please try again.')); }}>Sign in again</Button>
    {!!error && <Notice tone="warning">{error}</Notice>}
  </Screen>;
}
