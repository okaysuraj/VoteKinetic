import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Linking, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { Fingerprint } from 'lucide-react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Button } from '../../components/ui/Button';
import { DataState, Notice } from '../../components/ui/Details';
import { COLORS } from '../../theme';

export function BiometricSetupScreen() {
  const navigation = useNavigation<any>();
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const device = useQuery({ queryKey: ['biometric-hardware'], queryFn: async () => Platform.OS === 'web' ? { hardware: false, enrolled: false } : { hardware: await LocalAuthentication.hasHardwareAsync(), enrolled: await LocalAuthentication.isEnrolledAsync() } });
  const test = async () => {
    setChecking(true); setError(''); setResult('');
    try {
      const response = await LocalAuthentication.authenticateAsync({ promptMessage: 'Test VoteKinetic biometric unlock', fallbackLabel: 'Use device passcode' });
      if (response.success) setResult('Biometric check passed. Your device is ready.');
      else setError(response.error === 'user_cancel' ? 'You cancelled the check. Try again when you’re ready.' : 'The check didn’t complete. Please try again.');
    } catch (err: any) { setError(err.message || 'Couldn’t start biometric authentication.'); } finally { setChecking(false); }
  };
  return <Screen title="A familiar way to unlock." subtitle="Check your device’s biometric authentication." onBack={() => goBack(navigation)}>
    <DataState loading={device.isLoading} error={device.error?.message} onRetry={() => void device.refetch()}>
      <StatusHero icon={<Fingerprint size={40} color={COLORS.civicBlue} />} title={device.data?.enrolled ? 'Your device is ready.' : 'Set up on your device.'}
        message={Platform.OS === 'web' ? 'Biometric checks are available in the installed mobile app.' : !device.data?.hardware ? 'This device doesn’t report biometric hardware.' : !device.data?.enrolled ? 'Add a face or fingerprint in your device settings, then return here.' : 'Your biometric data stays with your device. VoteKinetic receives the result of the authentication check.'} />
      <Button size="lg" loading={checking} disabled={!device.data?.hardware || !device.data?.enrolled} onPress={test}>Test biometric unlock</Button>
      {Platform.OS !== 'web' && <Button variant="secondary" onPress={() => void Linking.openSettings()}>Open device settings</Button>}
      {!!result && <Notice tone="success">{result}</Notice>}{!!error && <Notice tone="warning">{error}</Notice>}
    </DataState>
  </Screen>;
}
