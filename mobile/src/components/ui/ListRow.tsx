import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { BORDER, COLORS, FONTS, RADIUS, TYPE } from '../../theme';
import { PressableSurface } from './PressableSurface';

export function ListRow({
  title,
  subtitle,
  icon,
  trailing,
  onPress,
  last = false,
  destructive = false,
}: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  trailing?: ReactNode;
  onPress?: () => void;
  last?: boolean;
  destructive?: boolean;
}) {
  const content = (
    <View style={[styles.row, !last && styles.divider]}>
      {icon && <View style={styles.icon}>{icon}</View>}
      <View style={styles.text}>
        <Text style={[TYPE.body, styles.title, destructive && { color: COLORS.civicRed }]}>{title}</Text>
        {!!subtitle && <Text style={[TYPE.secondary, styles.subtitle]}>{subtitle}</Text>}
      </View>
      {trailing || (onPress && <ChevronRight size={18} color={COLORS.ink} strokeWidth={2.5} />)}
    </View>
  );
  return onPress ? (
    <PressableSurface onPress={onPress} pressOffset={1} accessibilityLabel={title}>
      {content}
    </PressableSurface>
  ) : (
    content
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, minHeight: 58 },
  divider: { borderBottomWidth: BORDER.hairline, borderBottomColor: COLORS.wireHairline },
  icon: {
    backgroundColor: COLORS.blueTint,
    width: 38,
    height: 38,
    borderRadius: RADIUS.small,
    borderWidth: BORDER.thin,
    borderColor: COLORS.wire,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1, gap: 2 },
  title: { ...FONTS.sansSemiBold, fontSize: 15, lineHeight: 20, color: COLORS.ink },
  subtitle: { fontSize: 13, lineHeight: 18 },
});
