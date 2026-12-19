import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BORDER, COLORS, TYPE } from '../../theme';
import { MobileTopBar, type MobileTopBarAction } from '../MobileTopBar';

export function Screen({
  children,
  title,
  subtitle,
  onBack,
  actions,
  bottom,
  footer,
  step,
  refreshControl,
}: {
  children: ReactNode;
  title: string;
  subtitle?: string;
  onBack?: () => void;
  actions?: MobileTopBarAction[];
  bottom?: ReactNode;
  footer?: ReactNode;
  step?: number;
  refreshControl?: ScrollViewProps['refreshControl'];
}) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <MobileTopBar title="VoteKinetic" onBack={onBack} actions={actions || []} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={refreshControl}
        contentContainerStyle={[styles.content, { paddingBottom: (bottom ? 124 : 32) + insets.bottom }]}
      >
        <View style={styles.intro}>
          {step && (
            <View style={{ gap: 8, paddingBottom: 6 }}>
              <Text style={TYPE.label}>Step {step} of 6</Text>
              <View
                accessibilityRole="progressbar"
                accessibilityValue={{ min: 1, max: 6, now: step }}
                style={styles.progressTrack}
              >
                <View style={[styles.progressFill, { width: `${(step / 6) * 100}%` }]} />
              </View>
            </View>
          )}
          <Text accessibilityRole="header" style={TYPE.largeTitle}>
            {title}
          </Text>
          {!!subtitle && <Text style={TYPE.secondary}>{subtitle}</Text>}
        </View>
        {children}
      </ScrollView>
      {footer && (
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <View style={styles.footerInner}>{footer}</View>
        </View>
      )}
      {bottom}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  content: { paddingHorizontal: 18, paddingTop: 20, gap: 18, width: '100%', maxWidth: 680, alignSelf: 'center' },
  intro: { gap: 6, paddingBottom: 4 },
  progressTrack: {
    height: 8,
    backgroundColor: COLORS.paper,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
  },
  progressFill: { height: '100%', backgroundColor: COLORS.civicBlue },
  footer: {
    backgroundColor: COLORS.paper,
    borderTopWidth: BORDER.width,
    borderTopColor: COLORS.wire,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  footerInner: { width: '100%', maxWidth: 644, alignSelf: 'center', gap: 8 },
});
