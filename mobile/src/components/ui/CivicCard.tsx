import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export interface CivicCardProps {
  children: React.ReactNode;
  headerPrefix?: string;
  title?: string;
  headerRight?: React.ReactNode;
  shadow?: 'none' | 'sm' | 'default' | 'md' | 'lg';
  style?: ViewStyle;
}

const SHADOW_CONFIG = {
  none: { shadowOffset: { width: 0, height: 0 }, elevation: 0 },
  sm: { shadowOffset: { width: 2, height: 2 }, elevation: 2 },
  default: { shadowOffset: { width: 3, height: 3 }, elevation: 4 },
  md: { shadowOffset: { width: 3, height: 3 }, elevation: 4 },
  lg: { shadowOffset: { width: 5, height: 5 }, elevation: 6 },
};

export const CivicCard: React.FC<CivicCardProps> = ({
  children,
  headerPrefix,
  title,
  headerRight,
  shadow = 'default',
  style,
}) => {
  const shadowConfig = SHADOW_CONFIG[shadow];
  const hasHeader = headerPrefix || title || headerRight;

  return (
    <View
      style={[
        styles.card,
        {
          shadowOffset: shadowConfig.shadowOffset,
          shadowOpacity: shadow === 'none' ? 0 : 1,
          elevation: shadowConfig.elevation,
        },
        style,
      ]}
    >
      {hasHeader && (
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            {headerPrefix && (
              <Text style={styles.headerPrefix}>{headerPrefix}</Text>
            )}
            {title && (
              <Text style={styles.headerTitle}>{title}</Text>
            )}
          </View>
          {headerRight && (
            <View style={styles.headerRight}>{headerRight}</View>
          )}
        </View>
      )}
      <View style={styles.body}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: CIVIC_TOKENS.paper,
    borderWidth: 2,
    borderColor: CIVIC_TOKENS.ink,
    shadowColor: CIVIC_TOKENS.ink,
    shadowRadius: 0,
    overflow: 'visible',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: CIVIC_TOKENS.ink,
    backgroundColor: CIVIC_TOKENS.canvas,
    gap: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  headerPrefix: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: CIVIC_TOKENS.inkMuted,
  },
  headerTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: CIVIC_TOKENS.ink,
    flexShrink: 1,
  },
  headerRight: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  body: {
    padding: 16,
    flexGrow: 1,
  },
});
