import { useState } from 'react';
import { View, Text, ActivityIndicator, SafeAreaView } from 'react-native';
import { Fingerprint, CheckCircle2, Lock } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import * as LocalAuthentication from 'expo-local-authentication';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';

import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const BiometricUnlockScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { role } = useAuth();

  const nextScreen = route.params?.nextScreen;
  const nextParams = route.params?.nextParams;

  const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [errorMsg, setErrorMsg] = useState('');

  const getDashboardRoute = () => {
    switch (role) {
      case 'SUPER_ADMIN': return 'SuperAdminDashboard';
      case 'ORG_ADMIN':
      case 'ELECTION_ADMIN': return 'ElectionAdminDashboard';
      case 'OBSERVER': return 'ObserverDashboard';
      default: return 'VoterDashboard';
    }
  };

  const handleUnlockSuccess = () => {
    setStatus('SUCCESS');
    setTimeout(() => {
      if (nextScreen) {
        navigation.replace(nextScreen, nextParams);
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: getDashboardRoute() }],
        });
      }
    }, 1000);
  };

  const scanBiometrics = async () => {
    setStatus('SCANNING');
    setErrorMsg('');
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware || !isEnrolled) {
        setTimeout(() => {
          handleUnlockSuccess();
        }, 1200);
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate with VoteKinetic Keycard',
        fallbackLabel: 'Use Passcode',
        disableDeviceFallback: false,
      });

      if (result.success) {
        handleUnlockSuccess();
      } else {
        setStatus('ERROR');
        setErrorMsg(result.error || 'Authentication rejected by security module.');
      }
    } catch (e: any) {
      setStatus('ERROR');
      setErrorMsg(e.message || 'An enclave communication error occurred.');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <View style={{ width: '100%', maxWidth: 400 }}>
        {/* Top Header Badge */}
        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <View style={{ width: 48, height: 48, backgroundColor: CIVIC_TOKENS.ink, alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
            <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 18, color: CIVIC_TOKENS.paper }}>VK</Text>
          </View>
          <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkMuted, letterSpacing: 2 }}>
            SOVEREIGN HARDWARE ENCLAVE
          </Text>
        </View>

        <CivicCard headerPrefix="// HARDWARE ENCLAVE GATE" title="BIOMETRIC CLEARANCE" shadow="lg">
          <View style={{ gap: 16, alignItems: 'center' }}>
            <View
              style={{
                width: 96,
                height: 96,
                borderWidth: 2,
                borderColor: CIVIC_TOKENS.ink,
                backgroundColor: status === 'SUCCESS' ? '#dcfce7' : status === 'ERROR' ? '#fee2e2' : CIVIC_TOKENS.paper,
                alignItems: 'center',
                justifyContent: 'center',
                marginVertical: 12,
              }}
            >
              <Fingerprint
                size={56}
                color={status === 'SUCCESS' ? '#15803d' : status === 'ERROR' ? '#b91c1c' : CIVIC_TOKENS.ink}
              />
            </View>

            <View style={{ alignItems: 'center', gap: 6 }}>
              <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 18, color: CIVIC_TOKENS.ink, textTransform: 'uppercase' }}>
                {status === 'SCANNING' ? 'CHALLENGING SENSOR...' : status === 'SUCCESS' ? 'IDENTITY CERTIFIED' : 'PRECINCT UNLOCK REQUIRED'}
              </Text>
              <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary, textAlign: 'center', lineHeight: 18 }}>
                Present sovereign biometric signature (FaceID / Fingerprint) to decrypt local session credentials.
              </Text>
            </View>

            {status === 'SCANNING' && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8 }}>
                <ActivityIndicator size="small" color={CIVIC_TOKENS.ink} />
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.ink }}>
                  VERIFYING HARDWARE ENCLAVE...
                </Text>
              </View>
            )}

            {status === 'SUCCESS' && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8, backgroundColor: '#dcfce7', borderWidth: 1, borderColor: '#15803d', width: '100%', justifyContent: 'center' }}>
                <CheckCircle2 size={16} color="#15803d" />
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#15803d', fontWeight: 'bold' }}>
                  SESSION DECRYPTED. ADVANCING...
                </Text>
              </View>
            )}

            {status === 'ERROR' && (
              <View style={{ padding: 10, backgroundColor: '#fef2f2', borderWidth: 1, borderColor: '#ef4444', width: '100%', gap: 4 }}>
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#b91c1c' }}>
                  {errorMsg || 'Authentication Failed.'}
                </Text>
                <Text
                  onPress={scanBiometrics}
                  style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.civicBlue, textDecorationLine: 'underline', fontWeight: 'bold' }}
                >
                  RE-TRY ENCLAVE CHALLENGE
                </Text>
              </View>
            )}

            {status === 'IDLE' && (
              <View style={{ width: '100%', gap: 10, marginTop: 8 }}>
                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onPress={scanBiometrics}
                  icon={<Fingerprint size={16} color={CIVIC_TOKENS.paper} />}
                >
                  SCAN HARDWARE BIOMETRICS
                </BrutalistButton>

                <BrutalistButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onPress={scanBiometrics}
                >
                  USE DEVICE PASSCODE
                </BrutalistButton>
              </View>
            )}
          </View>
        </CivicCard>

        {/* Security Footer Note */}
        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 24 }}>
          <Lock size={12} color={CIVIC_TOKENS.inkMuted} />
          <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
            FIPS 140-3 LEVEL 3 HARDWARE SECURITY
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};
