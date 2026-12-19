import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { AuthLayout } from '../../components/AuthLayout';
import { Card } from '../../components/ui/Card';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { COLORS, TYPE } from '../../theme';

export function SignUpScreen() {
  const navigation = useNavigation<any>();
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const emailError = email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? 'Enter a valid email address.' : undefined;
  const passwordError = password && password.length < 8 ? 'Use at least 8 characters.' : undefined;
  const submit = async () => {
    if (loading) return;
    if (!email.trim() || !password || emailError || passwordError) { setError('Check your email address and password.'); return; }
    setLoading(true); setError('');
    try { await register(email.trim(), password); }
    catch (err: any) { setError(err.message || 'Couldn’t create your account. Please try again.'); }
    finally { setLoading(false); }
  };
  return <AuthLayout title="Make it count." subtitle="Create your account to participate in your organization’s elections." onBack={() => goBack(navigation)}>
    <Card><View style={{ gap: 20 }}>
      <TextField label="Email address" placeholder="you@example.com" value={email} onChangeText={setEmail} error={emailError}
        keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email" />
      <TextField label="Password" placeholder="Choose a password" value={password} onChangeText={setPassword} secureTextEntry
        autoCapitalize="none" autoComplete="new-password" helperText="Use at least 8 characters." error={passwordError}
        returnKeyType="go" onSubmitEditing={submit} />
      {!!error && <Text accessibilityRole="alert" style={[TYPE.secondary, { color: COLORS.civicRed }]}>{error}</Text>}
      <Button fullWidth size="lg" loading={loading} onPress={submit}>Create account</Button>
    </View></Card>
    <Text style={[TYPE.caption, { textAlign: 'center' }]}>Your organization determines which elections you’re eligible to join.</Text>
    <Button variant="ghost" onPress={() => navigation.navigate('Login')}>Already have an account? Sign in</Button>
  </AuthLayout>;
}
