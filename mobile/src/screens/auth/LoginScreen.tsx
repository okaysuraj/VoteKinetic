import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import * as LocalAuthentication from 'expo-local-authentication';
import { ArrowRight, AlertTriangle } from 'lucide-react-native';
import { MobileTopBar } from '../../components/MobileTopBar';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigation = useNavigation<any>();

  const handleBiometricAuth = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (hasHardware && isEnrolled) {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Login to VoteKinetic',
        fallbackLabel: 'Use Email/Password',
      });
      if (result.success) {
        console.log('Biometric success');
      }
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoFill = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('password123');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: CIVIC_TOKENS.canvas }}
    >
      <MobileTopBar
        title="VOTEKINETIC"
        actions={[]}
        onLogoPress={() => {}}
      />

      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, paddingVertical: 32 }}>
          <View style={{ width: '100%', maxWidth: 440, gap: 24 }}>

            {/* Header Title Banner */}
            <View style={{ gap: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <StatusStamp status="live" label="SECURE ACCESS NODE" size="sm" />
                <Text style={{
                  fontFamily: 'SpaceMono',
                  fontSize: 10,
                  color: CIVIC_TOKENS.inkMuted,
                  textTransform: 'uppercase',
                }}>
                  TLS 1.3 // ED25519
                </Text>
              </View>
              <Text style={{
                fontFamily: 'SpaceGrotesk-Bold',
                fontSize: 28,
                textTransform: 'uppercase',
                letterSpacing: -0.5,
                color: CIVIC_TOKENS.ink,
              }}>
                VOTER TERMINAL
              </Text>
              <Text style={{
                fontFamily: 'PlusJakartaSans',
                fontSize: 13,
                color: CIVIC_TOKENS.inkSecondary,
                lineHeight: 20,
              }}>
                Authenticate your identity to retrieve active election ballots, cast encrypted votes, and view cryptographic receipts.
              </Text>
            </View>

            {/* Civic Login Card */}
            <CivicCard
              headerPrefix="// FORM AUTH-01"
              title="CREDENTIAL ENTRY"
              shadow="lg"
            >
              <View style={{ gap: 20 }}>
                <BrutalistInput
                  label="Registered Email Address"
                  placeholder="citizen@organization.org"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoComplete="email"
                />

                <View style={{ gap: 4 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{
                      fontFamily: 'SpaceMono-Bold',
                      fontSize: 11,
                      textTransform: 'uppercase',
                      letterSpacing: 1.5,
                      color: CIVIC_TOKENS.ink,
                    }}>
                      Passphrase
                    </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                      <Text style={{
                        fontFamily: 'SpaceMono',
                        fontSize: 10,
                        color: CIVIC_TOKENS.civicBlue,
                        textTransform: 'uppercase',
                      }}>
                        Forgot Key?
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <BrutalistInput
                    placeholder="••••••••••••"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                    autoComplete="password"
                  />
                </View>

                {error ? (
                  <View style={{
                    padding: 12,
                    backgroundColor: '#fef2f2',
                    borderWidth: 2,
                    borderColor: CIVIC_TOKENS.civicRed,
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    gap: 8,
                  }}>
                    <AlertTriangle size={14} color={CIVIC_TOKENS.civicRed} style={{ marginTop: 1 }} />
                    <Text style={{
                      fontFamily: 'SpaceMono',
                      fontSize: 11,
                      color: CIVIC_TOKENS.civicRed,
                      flex: 1,
                    }}>
                      {error}
                    </Text>
                  </View>
                ) : null}

                <BrutalistButton
                  variant="primary"
                  size="lg"
                  fullWidth
                  isLoading={loading}
                  onPress={handleLogin}
                  iconRight={<ArrowRight size={18} color={CIVIC_TOKENS.paper} />}
                >
                  ACCESS VOTING STATION
                </BrutalistButton>

                {/* Demo Credentials */}
                <View style={{
                  borderTopWidth: 1,
                  borderTopColor: CIVIC_TOKENS.wireHairline,
                  paddingTop: 20,
                  marginTop: 4,
                }}>
                  <Text style={{
                    fontFamily: 'SpaceMono',
                    fontSize: 9,
                    textTransform: 'uppercase',
                    letterSpacing: 2,
                    color: CIVIC_TOKENS.inkMuted,
                    marginBottom: 8,
                  }}>
                    // INSTANT DEMO ROLES (TAP TO POPULATE):
                  </Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                    {[
                      { label: '[Voter Demo]', email: 'voter@votekinetic.com' },
                      { label: '[Admin Demo]', email: 'admin@votekinetic.com' },
                      { label: '[Observer Demo]', email: 'observer@votekinetic.com' },
                    ].map((demo) => (
                      <TouchableOpacity
                        key={demo.email}
                        onPress={() => handleDemoFill(demo.email)}
                        style={{
                          paddingHorizontal: 8,
                          paddingVertical: 4,
                          borderWidth: 1,
                          borderColor: CIVIC_TOKENS.wireSubtle,
                          backgroundColor: CIVIC_TOKENS.canvas,
                        }}
                      >
                        <Text style={{
                          fontFamily: 'SpaceMono-Bold',
                          fontSize: 10,
                          color: CIVIC_TOKENS.ink,
                        }}>
                          {demo.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>
            </CivicCard>

            {/* Registration Redirect */}
            <View style={{
              borderWidth: 2,
              borderColor: CIVIC_TOKENS.ink,
              backgroundColor: CIVIC_TOKENS.paper,
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              shadowColor: CIVIC_TOKENS.ink,
              shadowOffset: { width: 2, height: 2 },
              shadowOpacity: 1,
              shadowRadius: 0,
              elevation: 2,
            }}>
              <Text style={{
                fontFamily: 'SpaceMono',
                fontSize: 11,
                color: CIVIC_TOKENS.inkSecondary,
              }}>
                Unregistered citizen?
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                <Text style={{
                  fontFamily: 'SpaceMono-Bold',
                  fontSize: 11,
                  color: CIVIC_TOKENS.civicBlue,
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                }}>
                  Register Voter →
                </Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
