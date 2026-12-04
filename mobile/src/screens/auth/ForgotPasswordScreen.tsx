import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../firebase';
import { AuthLayout } from '../../components/AuthLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { TextField } from '../../components/ui/TextField';
import { COLORS, TYPE } from '../../theme';

export const ForgotPasswordScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleReset = async () => {
    if (!email.trim()) {
      setError('Enter your account’s email address.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || 'Couldn’t send a reset link. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  return <AuthLayout title={submitted ? 'Check your inbox.' : 'Forgot your password?'}
    subtitle={submitted ? 'We’ve sent a password reset link to ' + email + '.' : 'Enter your account’s email address and we’ll send you a reset link.'}
    onBack={() => navigation.navigate('Login')}>
    {submitted ? <Card><View style={{ gap: 20 }}><Text style={TYPE.body}>Open the link in your email to choose a new password. Check your spam folder if you don’t see it.</Text>
      <Button onPress={() => navigation.navigate('Login')}>Back to sign in</Button>
      <Button variant="ghost" onPress={() => setSubmitted(false)}>Use a different email</Button></View></Card> :
      <Card><View style={{ gap: 20 }}>
        <TextField label="Email address" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false}
          autoComplete="email" value={email} onChangeText={setEmail} returnKeyType="send" onSubmitEditing={handleReset} />
        {!!error && <Text accessibilityRole="alert" style={[TYPE.secondary, { color: COLORS.civicRed }]}>{error}</Text>}
        <Button fullWidth size="lg" loading={loading} onPress={handleReset}>Send reset link</Button>
      </View></Card>}
  </AuthLayout>;
};
