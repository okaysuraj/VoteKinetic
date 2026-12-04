import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowDown, ArrowUp } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { electionApi } from '../../api/elections';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { PressableSurface } from '../../components/ui/PressableSurface';
import { DataState, Notice } from '../../components/ui/Details';
import { ScopePicker } from '../../components/ScopePicker';
import { COLORS, TYPE } from '../../theme';

export function CandidateOrderingScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const [id, setId] = useState(params?.electionId);
  const query = useElection(id);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [rule, setRule] = useState('manual');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { setCandidates(query.election?.candidates || []); }, [query.election]);
  const arrange = (value: string) => {
    setRule(value);
    setCandidates(previous => {
      const next = [...previous];
      if (value === 'alphabetical') next.sort((a, b) => a.name.localeCompare(b.name));
      if (value === 'randomized') for (let i = next.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [next[i], next[j]] = [next[j], next[i]]; }
      return next;
    });
  };
  const move = (index: number, offset: number) => {
    const target = index + offset;
    if (target < 0 || target >= candidates.length) return;
    setRule('manual'); setCandidates(previous => { const next = [...previous]; [next[index], next[target]] = [next[target], next[index]]; return next; });
  };
  const save = async () => {
    setSaving(true); setError('');
    try { await electionApi.reorderCandidates(user!, id, candidates.map((candidate, order) => ({ id: candidate.id, order }))); goBack(navigation); }
    catch (err: any) { setError(err.message || 'Couldn’t save the order.'); } finally { setSaving(false); }
  };
  return <Screen title="A place for everyone." subtitle="Set the order candidates appear on the ballot." onBack={() => goBack(navigation)}
    footer={id && <Button size="lg" loading={saving} disabled={!candidates.length} onPress={save}>Save candidate order</Button>}>
    {!id ? <ScopePicker kind="election" onSelect={setId} /> : <DataState loading={query.loading} error={query.error} onRetry={() => void query.refresh()}>
      <SegmentedControl value={rule} onChange={arrange} options={[{ value: 'manual', label: 'Manual' }, { value: 'alphabetical', label: 'A–Z' }, { value: 'randomized', label: 'Shuffle' }]} />
      <Card>{candidates.map((candidate, index) => <View key={candidate.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 }}>
        <Text style={[TYPE.heading, { color: COLORS.civicBlue, minWidth: 24 }]}>{index + 1}</Text>
        <Text style={[TYPE.body, { flex: 1 }]}>{candidate.name}</Text>
        <PressableSurface disabled={saving || index === 0} accessibilityLabel={'Move ' + candidate.name + ' up'} onPress={() => move(index, -1)} style={{ minWidth: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center' }}><ArrowUp size={20} color={COLORS.civicBlue} /></PressableSurface>
        <PressableSurface disabled={saving || index === candidates.length - 1} accessibilityLabel={'Move ' + candidate.name + ' down'} onPress={() => move(index, 1)} style={{ minWidth: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center' }}><ArrowDown size={20} color={COLORS.civicBlue} /></PressableSurface>
      </View>)}</Card>
      {!!error && <Notice tone="error">{error}</Notice>}
    </DataState>}
  </Screen>;
}
