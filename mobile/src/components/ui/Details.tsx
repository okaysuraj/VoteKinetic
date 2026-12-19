import type { ReactNode } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { Check, CircleAlert, Info } from 'lucide-react-native';
import { BORDER, COLORS, FONTS, RADIUS, SHADOW, TYPE } from '../../theme';
import { Card } from './Card';
import { PressableSurface } from './PressableSurface';
import { EmptyState } from './EmptyState';

export function FormSection({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Card title={title}>
      <View style={{ gap: 18 }}>{children}</View>
    </Card>
  );
}

export function ChoiceRow({
  title,
  description,
  selected,
  onPress,
  disabled,
}: {
  title: string;
  description?: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <PressableSurface
      accessibilityRole="radio"
      accessibilityLabel={title}
      accessibilityState={{ checked: selected }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.choice, selected && styles.selected]}
    >
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={TYPE.heading}>{title}</Text>
        {description && <Text style={TYPE.secondary}>{description}</Text>}
      </View>
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected && <Check size={15} color={COLORS.paper} strokeWidth={3} />}
      </View>
    </PressableSurface>
  );
}

export function ToggleRow({
  title,
  description,
  value,
  onValueChange,
  disabled,
}: {
  title: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <View style={styles.toggle}>
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={[TYPE.body, FONTS.sansSemiBold]}>{title}</Text>
        {description && <Text style={[TYPE.secondary, { fontSize: 13 }]}>{description}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        accessibilityLabel={title}
        trackColor={{ false: COLORS.wireSubtle, true: COLORS.civicBlue }}
        thumbColor={COLORS.paper}
      />
    </View>
  );
}

export function Notice({
  title,
  children,
  tone = 'info',
}: {
  title?: string;
  children: ReactNode;
  tone?: 'info' | 'warning' | 'error' | 'success';
}) {
  const color =
    tone === 'error'
      ? COLORS.civicRed
      : tone === 'warning'
        ? COLORS.civicAmber
        : tone === 'success'
          ? COLORS.civicGreen
          : COLORS.civicBlue;
  const backgroundColor =
    tone === 'error'
      ? COLORS.redTint
      : tone === 'warning'
        ? COLORS.amberTint
        : tone === 'success'
          ? COLORS.greenTint
          : COLORS.blueTint;
  const Icon = tone === 'error' || tone === 'warning' ? CircleAlert : Info;
  return (
    <View
      accessibilityRole={tone === 'error' ? 'alert' : undefined}
      style={[
        styles.notice,
        {
          backgroundColor,
          borderColor: COLORS.wire,
          borderLeftColor: color,
        },
      ]}
    >
      <Icon size={19} color={color} strokeWidth={2.5} />
      <View style={{ flex: 1, gap: 3 }}>
        {title && <Text style={[TYPE.label, { color }]}>{title}</Text>}
        <Text style={[TYPE.secondary, { color: COLORS.ink }]}>{children}</Text>
      </View>
    </View>
  );
}

export function StatGrid({ items }: { items: { label: string; value: string | number | null | undefined }[] }) {
  return (
    <View style={styles.stats}>
      {items.map(item => (
        <View key={item.label} style={styles.stat}>
          <Text style={[TYPE.label, { color: COLORS.inkSecondary }]}>{item.label}</Text>
          <Text style={TYPE.title}>{item.value ?? '—'}</Text>
        </View>
      ))}
    </View>
  );
}

export function DetailRow({ label, value }: { label: string; value?: ReactNode }) {
  return (
    <View style={styles.detail}>
      <Text style={[TYPE.label, { flex: 1, color: COLORS.inkSecondary }]}>{label}</Text>
      <Text selectable style={[TYPE.body, FONTS.sansSemiBold, { flex: 1, textAlign: 'right', fontSize: 14 }]}>
        {value ?? '—'}
      </Text>
    </View>
  );
}

export function DataState({
  loading,
  error,
  onRetry,
  children,
}: {
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  children: ReactNode;
}) {
  if (loading) return <EmptyState loading title="Loading…" />;
  if (error)
    return (
      <EmptyState
        title="Couldn’t load this page"
        message={error}
        action={onRetry ? 'Try again' : undefined}
        onAction={onRetry}
      />
    );
  return <>{children}</>;
}

const styles = StyleSheet.create({
  choice: {
    backgroundColor: COLORS.paper,
    borderRadius: RADIUS.card,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    ...SHADOW.sm,
  },
  selected: {
    backgroundColor: COLORS.blueTint,
    borderColor: COLORS.civicBlue,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: RADIUS.small,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    backgroundColor: COLORS.paper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    backgroundColor: COLORS.civicBlue,
    borderColor: COLORS.ink,
  },
  toggle: { flexDirection: 'row', gap: 14, alignItems: 'center', paddingVertical: 4, minHeight: 50 },
  notice: {
    padding: 14,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderLeftWidth: 5,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  stat: {
    flexGrow: 1,
    flexBasis: '42%',
    padding: 16,
    gap: 8,
    backgroundColor: COLORS.paper,
    borderRadius: RADIUS.card,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    ...SHADOW.sm,
  },
  detail: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 11,
    alignItems: 'flex-start',
    borderBottomWidth: BORDER.hairline,
    borderBottomColor: COLORS.wireHairline,
  },
});
