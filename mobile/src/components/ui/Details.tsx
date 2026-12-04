import type { ReactNode } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { Check, CircleAlert, Info } from 'lucide-react-native';
import { COLORS, TYPE } from '../../theme';
import { Card } from './Card';
import { PressableSurface } from './PressableSurface';
import { EmptyState } from './EmptyState';

export function FormSection({ title, children }: { title?: string; children: ReactNode }) {
  return <Card title={title}><View style={{ gap: 20 }}>{children}</View></Card>;
}

export function ChoiceRow({ title, description, selected, onPress, disabled }: {
  title: string; description?: string; selected: boolean; onPress: () => void; disabled?: boolean;
}) {
  return <PressableSurface accessibilityRole="radio" accessibilityLabel={title} accessibilityState={{ checked: selected }}
    disabled={disabled} onPress={onPress} style={[styles.choice, selected && styles.selected]}>
    <View style={{ flex: 1, gap: 6 }}><Text style={TYPE.heading}>{title}</Text>{description && <Text style={TYPE.secondary}>{description}</Text>}</View>
    <View style={[styles.radio, selected && { backgroundColor: COLORS.civicBlue, borderColor: COLORS.civicBlue }]}>
      {selected && <Check size={16} color={COLORS.paper} strokeWidth={3} />}
    </View>
  </PressableSurface>;
}

export function ToggleRow({ title, description, value, onValueChange, disabled }: {
  title: string; description?: string; value: boolean; onValueChange: (value: boolean) => void; disabled?: boolean;
}) {
  return <View style={styles.toggle}>
    <View style={{ flex: 1, gap: 5 }}><Text style={TYPE.body}>{title}</Text>{description && <Text style={TYPE.caption}>{description}</Text>}</View>
    <Switch value={value} onValueChange={onValueChange} disabled={disabled} accessibilityLabel={title}
      trackColor={{ false: COLORS.wireSubtle, true: COLORS.civicGreen }} thumbColor={COLORS.paper} />
  </View>;
}

export function Notice({ title, children, tone = 'info' }: { title?: string; children: ReactNode; tone?: 'info' | 'warning' | 'error' | 'success' }) {
  const color = tone === 'error' ? COLORS.civicRed : tone === 'warning' ? COLORS.civicAmber : tone === 'success' ? COLORS.civicGreen : COLORS.civicBlue;
  const backgroundColor = tone === 'error' ? COLORS.redTint : tone === 'warning' ? COLORS.amberTint : tone === 'success' ? COLORS.greenTint : COLORS.blueTint;
  const Icon = tone === 'error' || tone === 'warning' ? CircleAlert : Info;
  return <View accessibilityRole={tone === 'error' ? 'alert' : undefined} style={[styles.notice, { backgroundColor }]}>
    <Icon size={20} color={color} /><View style={{ flex: 1, gap: 4 }}>{title && <Text style={[TYPE.body, { fontWeight: '600', color }]}>{title}</Text>}
      <Text style={TYPE.secondary}>{children}</Text></View>
  </View>;
}

export function StatGrid({ items }: { items: { label: string; value: string | number | null | undefined }[] }) {
  return <View style={styles.stats}>{items.map(item => <View key={item.label} style={styles.stat}>
    <Text style={TYPE.caption}>{item.label}</Text><Text style={TYPE.title}>{item.value ?? '—'}</Text>
  </View>)}</View>;
}

export function DetailRow({ label, value }: { label: string; value?: ReactNode }) {
  return <View style={styles.detail}><Text style={[TYPE.secondary, { flex: 1 }]}>{label}</Text>
    <Text selectable style={[TYPE.body, { flex: 1, textAlign: 'right', fontWeight: '500' }]}>{value ?? '—'}</Text></View>;
}

export function DataState({ loading, error, onRetry, children }: { loading?: boolean; error?: string | null; onRetry?: () => void; children: ReactNode }) {
  if (loading) return <EmptyState loading title="Loading…" />;
  if (error) return <EmptyState title="Couldn’t load this page" message={error} action={onRetry ? 'Try again' : undefined} onAction={onRetry} />;
  return <>{children}</>;
}

const styles = StyleSheet.create({
  choice: { backgroundColor: COLORS.paper, borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 16, borderWidth: 2, borderColor: 'transparent' },
  selected: { backgroundColor: COLORS.blueTint, borderColor: COLORS.civicBlue },
  radio: { width: 25, height: 25, borderRadius: 13, borderWidth: 1.5, borderColor: COLORS.wireSubtle, alignItems: 'center', justifyContent: 'center' },
  toggle: { flexDirection: 'row', gap: 16, alignItems: 'center', paddingVertical: 4, minHeight: 52 },
  notice: { padding: 18, borderRadius: 18, flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  stat: { flexGrow: 1, flexBasis: '42%', padding: 20, gap: 10, backgroundColor: COLORS.paper, borderRadius: 22 },
  detail: { flexDirection: 'row', gap: 16, paddingVertical: 12, alignItems: 'flex-start' },
});
