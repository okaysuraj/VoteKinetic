import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Eye, EyeOff } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { AuthLayout } from '../../components/AuthLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { TextField } from '../../components/ui/TextField';
import { PressableSurface } from '../../components/ui/PressableSurface';
import { COLORS, TYPE } from '../../theme';

export function LoginScreen() {
  const navigation = useNavigation<any>();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const emailError = email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? 'Enter a valid email address.' : undefined;
  const handleLogin = async () => {
    if (loading) return;
    if (!email.trim() || !password || emailError) { setError('Enter your email address and password to continue.'); return; }
    setLoading(true); setError('');
    try { await login(email.trim(), password); }
    catch (err: any) { setError(err.message || 'Couldn’t sign in. Check your details and try again.'); }
    finally { setLoading(false); }
  };
  return <AuthLayout title="Welcome back." subtitle="Sign in to find your elections and make your voice heard." onBack={() => navigation.navigate('Welcome')}>
    <Card><View style={styles.form}>
      <TextField label="Email address" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false}
        autoComplete="email" value={email} onChangeText={value => { setEmail(value); setError(''); }} error={emailError} returnKeyType="next" />
      <View style={styles.password}>
        <TextField label="Password" placeholder="Enter your password" secureTextEntry={!visible} autoCapitalize="none"
          autoComplete="current-password" value={password} onChangeText={value => { setPassword(value); setError(''); }}
          style={{ paddingRight: 54 }} returnKeyType="go" onSubmitEditing={handleLogin} />
        <View style={styles.eye}><PressableSurface accessibilityLabel={visible ? 'Hide password' : 'Show password'} onPress={() => setVisible(!visible)} style={styles.eyeTarget}>
          {visible ? <EyeOff size={20} color={COLORS.inkSecondary} /> : <Eye size={20} color={COLORS.inkSecondary} />}
        </PressableSurface></View>
      </View>
      <Button variant="ghost" onPress={() => navigation.navigate('ForgotPassword')}>Forgot password?</Button>
      {!!error && <Text accessibilityRole="alert" style={[TYPE.secondary, { color: COLORS.civicRed }]}>{error}</Text>}
      <Button fullWidth size="lg" isLoading={loading} onPress={handleLogin}>Sign in</Button>
    </View></Card>
    {__DEV__ && <View style={styles.demo}>
      <Text style={TYPE.caption}>Try a demo account</Text>
      <View style={styles.demoButtons}>{['Voter', 'Admin', 'Observer'].map(role => <Button key={role} size="sm" variant="secondary"
        onPress={() => { setEmail(`${role.toLowerCase()}@votekinetic.com`); setPassword('password123'); setError(''); }}>{role}</Button>)}</View>
    </View>}
    <Button variant="ghost" onPress={() => navigation.navigate('SignUp')}>New here? Create an account</Button>
  </AuthLayout>;
}
const styles = StyleSheet.create({
  form: { gap: 18 }, password: { position: 'relative' }, eye: { position: 'absolute', right: 4, bottom: 4 },
  eyeTarget: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  demo: { alignItems: 'center', gap: 10 }, demoButtons: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
});
