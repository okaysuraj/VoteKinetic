import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { BORDER, COLORS, RADIUS, SHADOW, TYPE } from '../../theme';

export interface CardProps {
  children: ReactNode;
  title?: string;
  headerRight?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function Card({ children, title, headerRight, style }: CardProps) {
  return (
    <View style={[styles.card, style]}>
      {(title || headerRight) && (
        <View style={styles.header}>
          {!!title && (
            <Text accessibilityRole="header" style={[TYPE.heading, styles.title]}>
              {title}
            </Text>
          )}
          {headerRight}
        </View>
      )}
      <View style={styles.body}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.paper,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    ...SHADOW.md,
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: BORDER.width,
    borderBottomColor: COLORS.wireHairline,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  title: { flexGrow: 1, flexShrink: 1, fontSize: 18, lineHeight: 23 },
  body: { padding: 18 },
});
