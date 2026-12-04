import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../theme';

/** Retained for existing routes; onboarding has no artificial splash delay. */
export function SplashScreen() {
  const navigation = useNavigation<any>();
  useEffect(() => { navigation.replace('Welcome'); }, [navigation]);
  return <View style={{ flex: 1, backgroundColor: COLORS.canvas, alignItems: 'center', justifyContent: 'center' }}>
    <ActivityIndicator color={COLORS.civicBlue} />
  </View>;
}
