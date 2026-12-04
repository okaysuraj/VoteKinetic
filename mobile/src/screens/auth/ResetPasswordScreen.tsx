import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { updatePassword, confirmPasswordReset } from 'firebase/auth';
import { auth } from '../../firebase';
import { AuthLayout } from '../../components/AuthLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { TextField } from '../../components/ui/TextField';
import { COLORS, TYPE } from '../../theme';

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
      setError('Use at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('The passwords don’t match.');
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


  return <AuthLayout title={submitted ? 'Password updated.' : 'Choose a new password.'}
    subtitle={submitted ? 'Your new password is ready to use.' : 'Use a strong password you haven’t used elsewhere.'}
    onBack={() => navigation.navigate('Login')}>
    <Card><View style={{ gap: 20 }}>{submitted ? <Button onPress={() => navigation.navigate('Login')}>Back to sign in</Button> : <>
      <TextField label="New password" placeholder="At least 8 characters" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" autoComplete="new-password"
        helperText="Use at least 8 characters." error={password.length > 0 && password.length < 8 ? 'Use at least 8 characters.' : undefined} />
      <TextField label="Confirm password" placeholder="Enter your new password again" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry autoCapitalize="none" autoComplete="new-password"
        returnKeyType="done" onSubmitEditing={handleReset} />
      {!!error && <Text accessibilityRole="alert" style={[TYPE.secondary, { color: COLORS.civicRed }]}>{error}</Text>}
      <Button size="lg" fullWidth loading={loading} onPress={handleReset}>Update password</Button>
    </>}</View></Card>
  </AuthLayout>;
};
