import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, TYPE } from '../../theme';
import { MobileTopBar, type MobileTopBarAction } from '../MobileTopBar';
import { MaterialSurface } from './MaterialSurface';

export function Screen({ children, title, subtitle, onBack, actions, bottom, footer, step, refreshControl }: {
  children: ReactNode; title: string; subtitle?: string; onBack?: () => void;
  actions?: MobileTopBarAction[]; bottom?: ReactNode; footer?: ReactNode; step?: number; refreshControl?: ScrollViewProps['refreshControl'];
}) {
  const insets = useSafeAreaInsets();
  return <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <MobileTopBar title="VoteKinetic" onBack={onBack} actions={actions || []} />
    <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" refreshControl={refreshControl}
      contentContainerStyle={[styles.content, { paddingBottom: (bottom ? 128 : 32) + insets.bottom }]}>
      <View style={styles.intro}>
        {step && <View style={{ gap: 10, paddingBottom: 8 }}>
          <Text style={TYPE.caption}>Step {step} of 6</Text>
          <View accessibilityRole="progressbar" accessibilityValue={{ min: 1, max: 6, now: step }} style={{ height: 4, borderRadius: 2, backgroundColor: COLORS.wireHairline }}>
            <View style={{ width: `${step / 6 * 100}%`, height: 4, borderRadius: 2, backgroundColor: COLORS.civicBlue }} />
          </View>
        </View>}
        <Text accessibilityRole="header" style={TYPE.largeTitle}>{title}</Text>
        {!!subtitle && <Text style={TYPE.secondary}>{subtitle}</Text>}
      </View>
      {children}
    </ScrollView>
    {footer && <MaterialSurface style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: Math.max(insets.bottom, 16) }}>
      <View style={{ width: '100%', maxWidth: 640, alignSelf: 'center', gap: 8 }}>{footer}</View>
    </MaterialSurface>}
    {bottom}
  </KeyboardAvoidingView>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  content: { paddingHorizontal: 20, paddingTop: 20, gap: 20, width: '100%', maxWidth: 680, alignSelf: 'center' },
  intro: { gap: 8, paddingBottom: 4 },
});
