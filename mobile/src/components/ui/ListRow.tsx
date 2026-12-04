import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { COLORS, TYPE } from '../../theme';
import { PressableSurface } from './PressableSurface';

export function ListRow({ title, subtitle, icon, trailing, onPress, last = false, destructive = false }: {
  title: string; subtitle?: string; icon?: ReactNode; trailing?: ReactNode; onPress?: () => void; last?: boolean; destructive?: boolean;
}) {
  const content = <View style={[styles.row, !last && styles.divider]}>
    {icon && <View style={styles.icon}>{icon}</View>}
    <View style={styles.text}><Text style={[TYPE.body, { fontWeight: '500' }, destructive && { color: COLORS.civicRed }]}>{title}</Text>
      {!!subtitle && <Text style={TYPE.caption}>{subtitle}</Text>}</View>
    {trailing || (onPress && <ChevronRight size={18} color={COLORS.inkMuted} />)}
  </View>;
  return onPress ? <PressableSurface onPress={onPress} accessibilityLabel={title} pressedScale={0.99}>{content}</PressableSurface> : content;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 15, minHeight: 60 },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: COLORS.wireHairline },
  icon: { backgroundColor: COLORS.blueTint, width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 3 },
});
