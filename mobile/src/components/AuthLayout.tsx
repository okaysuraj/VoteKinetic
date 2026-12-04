import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Vote } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MobileTopBar } from './MobileTopBar';
import { COLORS, TYPE } from '../theme';

export function AuthLayout({ title, subtitle, children, onBack }: {
  title: string; subtitle: string; children: ReactNode; onBack: () => void;
}) {
  const insets = useSafeAreaInsets();
  return <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
    <MobileTopBar onBack={onBack} />
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]}>
      <View style={styles.intro}>
        <View style={styles.icon}><Vote size={32} color={COLORS.civicBlue} /></View>
        <Text accessibilityRole="header" style={TYPE.largeTitle}>{title}</Text>
        <Text style={TYPE.secondary}>{subtitle}</Text>
      </View>
      {children}
    </ScrollView>
  </KeyboardAvoidingView>;
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  content: { flexGrow: 1, justifyContent: 'center', width: '100%', maxWidth: 480, alignSelf: 'center', padding: 24, gap: 24 },
  intro: { gap: 10, marginBottom: 4 },
  icon: { width: 68, height: 68, borderRadius: 22, backgroundColor: COLORS.blueTint, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
});
