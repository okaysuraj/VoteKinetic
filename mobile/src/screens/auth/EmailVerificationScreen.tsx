import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { sendEmailVerification } from 'firebase/auth';
import { auth } from '../../firebase';
import { useAuth } from '../../context/AuthContext';
import { Mail, RefreshCw, ArrowLeft } from 'lucide-react-native';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export const EmailVerificationScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);
  const [error, setError] = useState('');

  const handleSendVerification = async () => {
    if (!auth.currentUser) {
      setError('No active user session detected.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await sendEmailVerification(auth.currentUser);
      setSentNotice(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to dispatch verification email.');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckStatus = async () => {
    if (!auth.currentUser) return;
    setLoading(true);
    try {
      await auth.currentUser.reload();
      if (auth.currentUser.emailVerified) {
        Alert.alert('Accreditation Confirmed', 'Your voter email has been verified.', [
          { text: 'CONTINUE', onPress: () => navigation.navigate('VoterDashboard') }
        ]);
      } else {
        Alert.alert('Pending Verification', 'Email is not yet verified. Please click the link in your inbox.');
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to refresh accreditation status.');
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
            RETURN TO SIGN IN
          </BrutalistButton>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <StatusStamp status="pending" label="CITIZEN ACCREDITATION" size="sm" />
            <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted }}>
              PROTOCOL VER-01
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
            EMAIL ACCREDITATION
          </Text>
          <Text
            style={{
              fontFamily: 'PlusJakartaSans_400Regular',
              fontSize: 13,
              color: CIVIC_TOKENS.inkSecondary,
              lineHeight: 18,
            }}
          >
            Confirm your registered email address to activate your voting token entitlement.
          </Text>
        </View>

        <CivicCard headerPrefix="// IDENTITY VALIDATION" title="ELECTOR STATUS" shadow="md">
          <View style={{ gap: 16 }}>
            <View
              style={{
                padding: 12,
                backgroundColor: CIVIC_TOKENS.canvas,
                borderWidth: 1,
                borderColor: CIVIC_TOKENS.wireSubtle,
                flexDirection: 'row',
                gap: 12,
                alignItems: 'center',
              }}
            >
              <Mail size={22} color={CIVIC_TOKENS.civicBlue} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: CIVIC_TOKENS.inkMuted, textTransform: 'uppercase' }}>
                  Registered Elector Address
                </Text>
                <Text style={{ fontFamily: 'SpaceGrotesk_700Bold', fontSize: 14, color: CIVIC_TOKENS.ink }}>
                  {auth.currentUser?.email || user?.email || 'citizen@jurisdiction.gov'}
                </Text>
              </View>
            </View>

            {error ? (
              <View style={{ padding: 10, backgroundColor: '#fef2f2', borderWidth: 1, borderColor: '#ef4444' }}>
                <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: '#b91c1c' }}>
                  {error}
                </Text>
              </View>
            ) : null}

            {sentNotice && (
              <View style={{ padding: 10, backgroundColor: '#f0fdf4', borderWidth: 1, borderColor: '#22c55e' }}>
                <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: '#15803d' }}>
                  Verification link transmitted. Please check your inbox and junk folder.
                </Text>
              </View>
            )}

            <BrutalistButton
              variant="primary"
              size="lg"
              fullWidth
              onPress={handleCheckStatus}
              disabled={loading}
              icon={<RefreshCw size={16} color={CIVIC_TOKENS.paper} />}
            >
              {loading ? 'CHECKING LEDGER...' : 'CONFIRM VERIFICATION STATUS'}
            </BrutalistButton>

            <BrutalistButton
              variant="outline"
              size="md"
              fullWidth
              onPress={handleSendVerification}
              disabled={loading}
            >
              RESEND VERIFICATION EMAIL
            </BrutalistButton>
          </View>
        </CivicCard>
      </ScrollView>
    </SafeAreaView>
  );
};
