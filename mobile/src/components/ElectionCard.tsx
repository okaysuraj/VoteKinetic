import { StyleSheet, Text, View } from 'react-native';
import { CalendarDays, ChevronRight, Vote } from 'lucide-react-native';
import type { ElectionSummary } from '../api/elections';
import { COLORS, FONTS, RADIUS, TYPE } from '../theme';
import { PressableSurface } from './ui/PressableSurface';
import { StatusBadge } from './ui/StatusBadge';

export type ElectionPhase = 'active' | 'upcoming' | 'past' | 'paused' | 'draft';
export function electionPhase(election: ElectionSummary, now = Date.now()): ElectionPhase {
  if (['CLOSED', 'CANCELLED'].includes(election.status) || new Date(election.endDate).getTime() < now) return 'past';
  if (election.status === 'PAUSED') return 'paused';
  if (new Date(election.startDate).getTime() > now) return 'upcoming';
  if (election.status === 'DRAFT') return 'draft';
  return 'active';
}
export function electionDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Schedule to be confirmed' : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function ElectionCard({ election, onPress }: { election: ElectionSummary; onPress: () => void }) {
  const phase = electionPhase(election);
  const label = { active: 'Voting open', upcoming: 'Upcoming', past: election.status === 'CANCELLED' ? 'Cancelled' : 'Closed', paused: 'Paused', draft: 'Draft' }[phase];
  return <PressableSurface onPress={onPress} accessibilityLabel={`${election.title}, ${label}`} style={styles.card}>
    <View style={styles.top}>
      <View style={styles.icon}><Vote size={23} color={COLORS.civicBlue} /></View>
      <StatusBadge status={phase === 'active' ? 'live' : phase === 'past' ? 'closed' : 'pending'} label={label} />
    </View>
    <Text style={[TYPE.heading, styles.title]}>{election.title}</Text>
    {!!election.description && <Text style={TYPE.secondary} numberOfLines={2}>{election.description}</Text>}
    <View style={styles.footer}>
      <CalendarDays size={15} color={COLORS.inkSecondary} />
      <Text style={[TYPE.caption, { flex: 1 }]}>{phase === 'upcoming' ? 'Opens' : phase === 'past' ? 'Closed' : 'Closes'} {electionDate(phase === 'upcoming' ? election.startDate : election.endDate)}</Text>
      <View style={styles.link}><Text style={styles.linkText}>View election</Text><ChevronRight size={15} color={COLORS.civicBlue} /></View>
    </View>
  </PressableSurface>;
}

const styles = StyleSheet.create({
  card: { padding: 20, gap: 12, backgroundColor: COLORS.paper, borderRadius: RADIUS.card, borderCurve: 'continuous' },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  icon: { width: 46, height: 46, borderRadius: 15, backgroundColor: COLORS.blueTint, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, lineHeight: 28, letterSpacing: -0.4 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 7, borderTopWidth: StyleSheet.hairlineWidth, borderColor: COLORS.wireHairline, paddingTop: 15, marginTop: 3, flexWrap: 'wrap' },
  link: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  linkText: { ...FONTS.sansSemiBold, fontSize: 13, color: COLORS.civicBlue, lineHeight: 18 },
});
