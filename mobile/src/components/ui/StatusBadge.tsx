import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { BORDER, COLORS, FONTS, RADIUS } from '../../theme';

export type StatusType = 'verified' | 'live' | 'closed' | 'pending' | 'danger' | 'neutral' | 'mono' | 'active' | 'draft';

const statusColors = {
  verified: [COLORS.greenTint, COLORS.civicGreen, 'Verified'],
  active: [COLORS.greenTint, COLORS.civicGreen, 'Active'],
  live: [COLORS.blueTint, COLORS.civicBlue, 'Voting open'],
  pending: [COLORS.amberTint, COLORS.civicAmber, 'Upcoming'],
  danger: [COLORS.redTint, COLORS.civicRed, 'Needs attention'],
  closed: [COLORS.canvas, COLORS.inkSecondary, 'Closed'],
  draft: [COLORS.canvas, COLORS.inkSecondary, 'Draft'],
  neutral: [COLORS.canvas, COLORS.ink, 'Official'],
  mono: [COLORS.canvas, COLORS.ink, 'Record'],
} as const;

export function StatusBadge({
  status,
  label,
  size = 'md',
  showDot = true,
  style,
}: {
  status: StatusType;
  label?: string;
  size?: 'sm' | 'md';
  showDot?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const [backgroundColor, color, defaultLabel] = statusColors[status] || statusColors.neutral;
  const displayLabel =
    label && label === label.toUpperCase() && !/RSA|SHA|TLS|ED25519/.test(label)
      ? label.replaceAll('_', ' ').toLowerCase().replace(/^\w/, letter => letter.toUpperCase())
      : label || defaultLabel;

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor,
          borderColor: color,
          paddingVertical: size === 'sm' ? 3 : 4,
        },
        style,
      ]}
    >
      {showDot && <View style={[styles.dot, { backgroundColor: color }]} />}
      <Text style={[styles.label, { color }]}>{displayLabel}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 8,
    borderRadius: RADIUS.small,
    borderWidth: BORDER.thin,
    flexShrink: 1,
  },
  label: {
    ...FONTS.monoBold,
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    flexShrink: 1,
  },
  dot: { width: 6, height: 6, borderRadius: 0 },
});
