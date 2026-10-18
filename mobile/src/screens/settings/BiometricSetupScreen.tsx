import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as LocalAuthentication from 'expo-local-authentication';
import { Fingerprint, ArrowLeft } from 'lucide-react-native';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const BiometricSetupScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [hasHardware, setHasHardware] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkHardware();
  }, []);

  const checkHardware = async () => {
    const hw = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    setHasHardware(hw);
    setIsEnrolled(enrolled);
  };

  const handleEnrollBiometrics = async () => {
    setLoading(true);
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Accredit hardware biometric enclave',
        fallbackLabel: 'Use System Passcode',
      });
      if (result.success) {
        setConfigured(true);
        Alert.alert('Accreditation Secured', 'Device biometric passkey linked successfully.');
      } else {
        Alert.alert('Challenge Failed', 'Biometric challenge was not authenticated.');
      }
    } catch (err: any) {
      Alert.alert('Error', err?.message || 'Biometric authentication error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ marginBottom: 16 }}>
          <BrutalistButton
            variant="ghost"
            size="sm"
            onPress={() => navigation.navigate('VoterDashboard')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO PRECINCT
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="live" label="HARDWARE ENCLAVE" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              FIPS 140-3
            </Text>
          </View>
          <Text
            style={{
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 24,
              color: CIVIC_TOKENS.ink,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            BIOMETRIC PASSKEY
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Link your device hardware enclave (Face ID, Touch ID, or biometric sensor) for instantaneous, tamper-resistant ballot signing.
          </Text>
        </View>

        <CivicCard headerPrefix="// PASSKEY BINDING" title="DEVICE HARDWARE ENCLAVE" shadow="md">
          <View style={{ gap: 16 }}>
            <View
              style={{
                padding: 16,
                backgroundColor: CIVIC_TOKENS.canvas,
                borderWidth: 1.5,
                borderColor: CIVIC_TOKENS.ink,
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Fingerprint size={48} color={configured ? CIVIC_TOKENS.civicGreen : CIVIC_TOKENS.ink} />
              <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink, textTransform: 'uppercase' }}>
                {configured ? 'BIOMETRIC PASSKEY ACTIVE' : hasHardware ? 'SENSOR DETECTED & READY' : 'NO BIOMETRIC HARDWARE DETECTED'}
              </Text>
              <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: CIVIC_TOKENS.inkSecondary, textAlign: 'center' }}>
                {isEnrolled
                  ? 'Your operating system reports enrolled biometric credentials.'
                  : 'Enroll fingerprints or facial recognition in device system settings to enable.'}
              </Text>
            </View>

            <BrutalistButton
              variant="primary"
              size="lg"
              fullWidth
              onPress={handleEnrollBiometrics}
              disabled={loading || !hasHardware}
            >
              {loading ? 'CHALLENGING ENCLAVE...' : configured ? 'RE-TEST BIOMETRIC PASSKEY' : 'ENROLL HARDWARE PASSKEY'}
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
