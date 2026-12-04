import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { COLORS, TYPE } from '../../theme';

export function StatusHero({ title, message, icon, tone = 'info' }: { title: string; message: string; icon: ReactNode; tone?: 'info' | 'success' | 'warning' | 'error' }) {
  const backgroundColor = tone === 'success' ? COLORS.greenTint : tone === 'warning' ? COLORS.amberTint : tone === 'error' ? COLORS.redTint : COLORS.blueTint;
  return <View style={{ paddingVertical: 20, alignItems: 'center', gap: 16 }}>
    <View style={{ width: 88, height: 88, borderRadius: 28, backgroundColor, justifyContent: 'center', alignItems: 'center' }}>{icon}</View>
    <Text style={[TYPE.title, { textAlign: 'center' }]}>{title}</Text><Text style={[TYPE.secondary, { textAlign: 'center', maxWidth: 420 }]}>{message}</Text>
  </View>;
}
