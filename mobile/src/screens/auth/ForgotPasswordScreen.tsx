import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../firebase';
import { ArrowLeft, ArrowRight, ShieldAlert, CheckCircle2 } from 'lucide-react-native';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const ForgotPasswordScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleReset = async () => {
    if (!email.trim()) {
      setError('Please provide your registered voter email address.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to dispatch password recovery instructions.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Navigation Back */}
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

        {/* Header Block */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="pending" label="CREDENTIAL RECOVERY" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              PROTOCOL SEC-REC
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
            PASSPHRASE RECOVERY
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Initiate zero-knowledge authentication recovery for your accredited voter credentials.
          </Text>
        </View>

        {/* Recovery Form */}
        <CivicCard headerPrefix="// RECOVERY VOUCHER" title="DISPATCH ACCESS KEY" shadow="md">
          {!submitted ? (
            <View style={{ gap: 16 }}>
              <View
                style={{
                  padding: 12,
                  backgroundColor: CIVIC_TOKENS.canvas,
                  borderWidth: 1,
                  borderColor: CIVIC_TOKENS.wireSubtle,
                  flexDirection: 'row',
                  gap: 10,
                  alignItems: 'center',
                }}
              >
                <ShieldAlert size={18} color={CIVIC_TOKENS.civicBlue} />
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: CIVIC_TOKENS.inkSecondary, flex: 1 }}>
                  Recovery links expire in 15 minutes and will be transmitted via encrypted institutional routing.
                </Text>
              </View>

              {error ? (
                <View style={{ padding: 10, backgroundColor: '#fef2f2', borderWidth: 1, borderColor: '#ef4444' }}>
                  <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: '#b91c1c' }}>
                    {error}
                  </Text>
                </View>
              ) : null}

              <BrutalistInput
                label="REGISTERED VOTER EMAIL"
                value={email}
                onChangeText={setEmail}
                placeholder="citizen@jurisdiction.gov"
                autoCapitalize="none"
                keyboardType="email-address"
              />

              <BrutalistButton
                variant="primary"
                size="lg"
                fullWidth
                onPress={handleReset}
                disabled={loading}
                icon={<ArrowRight size={16} color={CIVIC_TOKENS.paper} />}
              >
                {loading ? 'TRANSMITTING...' : 'DISPATCH RECOVERY LINK'}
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
                Recovery Link Dispatched
              </Text>
              <Text
                style={{
                  fontFamily: 'PlusJakartaSans_400Regular',
                  fontSize: 13,
                  color: CIVIC_TOKENS.inkSecondary,
                  textAlign: 'center',
                  lineHeight: 18,
                }}
              >
                An encrypted credential reset link has been dispatched to {email}. Follow the instructions to reset your passphrase.
              </Text>

              <BrutalistButton
                variant="secondary"
                size="md"
                fullWidth
                onPress={() => navigation.navigate('Login')}
              >
                RETURN TO SIGN IN
              </BrutalistButton>
            </View>
          )}
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
