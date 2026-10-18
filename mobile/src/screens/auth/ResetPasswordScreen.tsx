import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { updatePassword, confirmPasswordReset } from 'firebase/auth';
import { auth } from '../../firebase';
import { ArrowLeft, CheckCircle2 } from 'lucide-react-native';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const ResetPasswordScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { oobCode } = route.params || {};

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleReset = async () => {
    if (password.length < 8) {
      setError('Passphrase must contain at least 8 cryptographic characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Confirmation passphrase does not match.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      if (oobCode) {
        await confirmPasswordReset(auth, oobCode, password);
      } else if (auth.currentUser) {
        await updatePassword(auth.currentUser, password);
      } else {
        throw new Error('No active authentication session or recovery token found.');
      }
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to update credentials.');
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
            onPress={() => navigation.navigate('Login')}
            icon={<ArrowLeft size={16} color={CIVIC_TOKENS.ink} />}
          >
            RETURN TO AUTHENTICATION
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="live" label="KEY RE-EXCHANGE" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              PROTOCOL SEC-RESET
            </Text>
          </View>
          <Text
            style={{
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 26,
              color: CIVIC_TOKENS.ink,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            RESET PASSPHRASE
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Establish a replacement cryptographic keyphrase to secure your digital voting rights.
          </Text>
        </View>

        <CivicCard headerPrefix="// CREDENTIAL RE-ISSUE" title="NEW PASSPHRASE DOCKET" shadow="md">
          {!submitted ? (
            <View style={{ gap: 16 }}>
              {error ? (
                <View style={{ padding: 10, backgroundColor: '#fef2f2', borderWidth: 1, borderColor: '#ef4444' }}>
                  <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: '#b91c1c' }}>
                    {error}
                  </Text>
                </View>
              ) : null}

              <BrutalistInput
                label="NEW PASSPHRASE (MIN 8 CHARS)"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholder="••••••••••••"
              />

              <BrutalistInput
                label="CONFIRM NEW PASSPHRASE"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                placeholder="••••••••••••"
              />

              <BrutalistButton
                variant="primary"
                size="lg"
                fullWidth
                onPress={handleReset}
                disabled={loading}
              >
                {loading ? 'COMMITTING...' : 'UPDATE PASSPHRASE'}
              </BrutalistButton>
            </View>
          ) : (
            <View style={{ gap: 16, alignItems: 'center', paddingVertical: 12 }}>
              <CheckCircle2 size={42} color={CIVIC_TOKENS.civicGreen} />
              <Text
                style={{
                  fontFamily: 'SpaceGrotesk_700Bold',
                  fontSize: 16,
                  color: CIVIC_TOKENS.ink,
                  textTransform: 'uppercase',
                  textAlign: 'center',
                }}
              >
                Passphrase Successfully Updated
              </Text>
              <Text
                style={{
                  fontFamily: 'PlusJakartaSans_400Regular',
                  fontSize: 13,
                  color: CIVIC_TOKENS.inkSecondary,
                  textAlign: 'center',
                }}
              >
                Your credentials have been securely re-keyed. Please sign in with your updated passphrase.
              </Text>

              <BrutalistButton
                variant="primary"
                size="md"
                fullWidth
                onPress={() => navigation.navigate('Login')}
              >
                SIGN IN NOW
              </BrutalistButton>
            </View>
          )}
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
