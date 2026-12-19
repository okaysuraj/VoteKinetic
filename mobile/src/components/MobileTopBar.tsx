import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, Vote } from 'lucide-react-native';
import { BORDER, COLORS, FONTS, RADIUS } from '../theme';
import { PressableSurface } from './ui/PressableSurface';

export interface MobileTopBarAction {
  iconNode: ReactNode;
  onPress?: () => void;
  badge?: boolean;
  label?: string;
}

interface Props {
  title?: string;
  actions?: MobileTopBarAction[];
  showLogo?: boolean;
  onLogoPress?: () => void;
  onBack?: () => void;
}

export function MobileTopBar({
  title = 'VoteKinetic',
  actions = [],
  showLogo = true,
  onLogoPress,
  onBack,
}: Props) {
  const insets = useSafeAreaInsets();
  const brand = (
    <View style={styles.brand}>
      {showLogo && !onBack && (
        <View style={styles.logo}>
          <Vote size={18} color={COLORS.paper} strokeWidth={2.5} />
        </View>
      )}
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
    </View>
  );

  return (
    <View style={[styles.bar, { paddingTop: insets.top }]}>
      <View style={styles.inner}>
        {onBack && (
          <PressableSurface onPress={onBack} accessibilityLabel="Go back" hitSlop={8} style={styles.back}>
            <ChevronLeft size={22} color={COLORS.ink} strokeWidth={2.5} />
          </PressableSurface>
        )}
        <View style={styles.brandSpace}>
          {onLogoPress ? (
            <PressableSurface onPress={onLogoPress} accessibilityLabel={title} pressOffset={1}>
              {brand}
            </PressableSurface>
          ) : (
            brand
          )}
        </View>
        <View style={styles.actions}>
          {actions.map((action, index) =>
            action.onPress ? (
              <PressableSurface
                key={index}
                onPress={action.onPress}
                pressOffset={1}
                accessibilityLabel={action.label || 'Open options'}
                hitSlop={4}
                style={styles.action}
              >
                {action.iconNode}
                {action.badge && <View style={styles.badge} />}
              </PressableSurface>
            ) : (
              <View key={index} style={styles.action}>
                {action.iconNode}
              </View>
            ),
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: COLORS.paper,
    borderBottomWidth: BORDER.width,
    borderBottomColor: COLORS.wire,
  },
  inner: {
    minHeight: 58,
    paddingHorizontal: 14,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandSpace: { flex: 1, flexShrink: 1 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 42 },
  logo: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.small,
    backgroundColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...FONTS.displayBold,
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: -0.4,
    color: COLORS.ink,
    flexShrink: 1,
  },
  back: {
    width: 40,
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.canvas,
    borderWidth: BORDER.thin,
    borderColor: COLORS.wire,
    borderRadius: RADIUS.small,
  },
  actions: { flexDirection: 'row', gap: 8 },
  action: {
    width: 40,
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.canvas,
    borderWidth: BORDER.thin,
    borderColor: COLORS.wire,
    borderRadius: RADIUS.small,
  },
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 0,
    backgroundColor: COLORS.civicRedBright,
    borderWidth: 1,
    borderColor: COLORS.ink,
  },
});
