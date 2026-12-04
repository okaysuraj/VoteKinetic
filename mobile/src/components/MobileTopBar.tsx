import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, Vote } from 'lucide-react-native';
import { COLORS, FONTS } from '../theme';
import { MaterialSurface } from './ui/MaterialSurface';
import { PressableSurface } from './ui/PressableSurface';

export interface MobileTopBarAction { iconNode: ReactNode; onPress?: () => void; badge?: boolean; label?: string }
interface Props { title?: string; actions?: MobileTopBarAction[]; showLogo?: boolean; onLogoPress?: () => void; onBack?: () => void }

export function MobileTopBar({ title = 'VoteKinetic', actions = [], showLogo = true, onLogoPress, onBack }: Props) {
  const insets = useSafeAreaInsets();
  const brand = <View style={styles.brand}>
    {showLogo && !onBack && <View style={styles.logo}><Vote size={20} color={COLORS.civicBlue} strokeWidth={2} /></View>}
    <Text style={styles.title} numberOfLines={1}>{title}</Text>
  </View>;
  return <MaterialSurface style={{ paddingTop: insets.top }}>
    <View style={styles.inner}>
      {onBack && <PressableSurface onPress={onBack} accessibilityLabel="Go back" hitSlop={8} style={styles.back}>
        <ChevronLeft size={26} color={COLORS.civicBlue} strokeWidth={2} />
      </PressableSurface>}
      <View style={styles.brandSpace}>{onLogoPress ? <PressableSurface onPress={onLogoPress} accessibilityLabel={title}>{brand}</PressableSurface> : brand}</View>
      <View style={styles.actions}>
        {actions.map((action, index) => action.onPress ? <PressableSurface key={index} onPress={action.onPress}
          accessibilityLabel={action.label || 'Open options'} hitSlop={4} style={styles.action}>
          {action.iconNode}{action.badge && <View style={styles.badge} />}
        </PressableSurface> : <View key={index} style={styles.action}>{action.iconNode}</View>)}
      </View>
    </View>
  </MaterialSurface>;
}

const styles = StyleSheet.create({
  inner: { minHeight: 60, paddingHorizontal: 16, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 6 },
  brandSpace: { flex: 1, flexShrink: 1 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9, minHeight: 44 },
  logo: { width: 34, height: 34, borderRadius: 11, backgroundColor: COLORS.blueTint, alignItems: 'center', justifyContent: 'center' },
  title: { ...FONTS.sansSemiBold, fontSize: 17, lineHeight: 23, letterSpacing: -0.3, color: COLORS.ink, flexShrink: 1 },
  back: { width: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  actions: { flexDirection: 'row', gap: 6 },
  action: { width: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.canvas, borderRadius: 22 },
  badge: { position: 'absolute', top: 9, right: 10, width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.civicRed, borderWidth: 1, borderColor: COLORS.paper },
});
