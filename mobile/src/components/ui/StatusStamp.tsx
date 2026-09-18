import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { CIVIC_TOKENS } from '../../fonts/loadFonts';

export type StatusType =
  | 'verified'
  | 'live'
  | 'closed'
  | 'pending'
  | 'danger'
  | 'neutral'
  | 'mono'
  | 'active'
  | 'draft';

export interface StatusStampProps {
  status: StatusType;
  label?: string;
  size?: 'sm' | 'md';
  showDot?: boolean;
  style?: ViewStyle;
}

interface StatusConfig {
  bg: string;
  text: string;
  border: string;
  defaultLabel: string;
  dotColor: string;
}

const STATUS_CONFIG: Record<StatusType, StatusConfig> = {
  verified: {
    bg: '#ecfdf5',
    text: '#022c22',
    border: '#166534',
    defaultLabel: 'VERIFIED',
    dotColor: '#16a34a',
  },
  active: {
    bg: '#ecfdf5',
    text: '#022c22',
    border: '#166534',
    defaultLabel: 'ACTIVE',
    dotColor: '#16a34a',
  },
  live: {
    bg: '#eff6ff',
    text: '#172554',
    border: CIVIC_TOKENS.civicBlue,
    defaultLabel: 'POLLS OPEN',
    dotColor: CIVIC_TOKENS.civicBlue,
  },
  closed: {
    bg: '#f4f4f5',
    text: '#27272a',
    border: '#3f3f46',
    defaultLabel: 'CONCLUDED',
    dotColor: '#71717a',
  },
  pending: {
    bg: '#fffbeb',
    text: '#422006',
    border: '#a16207',
    defaultLabel: 'PENDING AUDIT',
    dotColor: '#ca8a04',
  },
  draft: {
    bg: CIVIC_TOKENS.canvas,
    text: CIVIC_TOKENS.inkSecondary,
    border: CIVIC_TOKENS.wireHairline,
    defaultLabel: 'DRAFT',
    dotColor: CIVIC_TOKENS.inkMuted,
  },
  danger: {
    bg: '#fef2f2',
    text: '#450a0a',
    border: CIVIC_TOKENS.civicRed,
    defaultLabel: 'FLAGGED',
    dotColor: CIVIC_TOKENS.civicRed,
  },
  neutral: {
    bg: CIVIC_TOKENS.canvas,
    text: CIVIC_TOKENS.ink,
    border: CIVIC_TOKENS.ink,
    defaultLabel: 'OFFICIAL',
    dotColor: CIVIC_TOKENS.ink,
  },
  mono: {
    bg: CIVIC_TOKENS.paper,
    text: CIVIC_TOKENS.ink,
    border: 'rgba(9,9,11,0.4)',
    defaultLabel: 'LEDGER',
    dotColor: CIVIC_TOKENS.inkSecondary,
  },
};

const SIZE_CONFIG = {
  sm: { fontSize: 9, paddingH: 8, paddingV: 3, dotSize: 5, gap: 5, borderWidth: 1 },
  md: { fontSize: 11, paddingH: 10, paddingV: 4, dotSize: 6, gap: 7, borderWidth: 1.5 },
};

export const StatusStamp: React.FC<StatusStampProps> = ({
  status,
  label,
  size = 'md',
  showDot = true,
  style,
}) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.neutral;
  const sizeConfig = SIZE_CONFIG[size];
  const displayLabel = label || config.defaultLabel;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: config.bg,
          borderColor: config.border,
          borderWidth: sizeConfig.borderWidth,
          paddingHorizontal: sizeConfig.paddingH,
          paddingVertical: sizeConfig.paddingV,
          gap: sizeConfig.gap,
        },
        style,
      ]}
    >
      {showDot && (
        <View
          style={[
            styles.dot,
            {
              backgroundColor: config.dotColor,
              width: sizeConfig.dotSize,
              height: sizeConfig.dotSize,
            },
          ]}
        />
      )}
      <Text
        style={[
          styles.label,
          {
            color: config.text,
            fontSize: sizeConfig.fontSize,
          },
        ]}
      >
        [{displayLabel}]
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  dot: {
    // Square dots (no borderRadius) for brutalist aesthetic
  },
  label: {
    fontFamily: 'SpaceMono-Bold',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
});
