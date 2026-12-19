import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { reminderApi } from '../../api/notifications';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { DataState, StatGrid, DetailRow, Notice } from '../../components/ui/Details';
import { ScopePicker } from '../../components/ScopePicker';
import { formatDate } from '../../utils/format';

export function ElectionCountdownScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user, role } = useAuth();
  const isAdmin = ['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN'].includes(role || '');
  const [id, setId] = useState(params?.electionId);
  const query = useElection(id);
  const [now, setNow] = useState(Date.now());
  const [busy, setBusy] = useState(false);
  const [reminded, setReminded] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { const timer = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer); }, []);
  const remaining = Math.max(0, Math.floor((new Date(query.election?.startDate || now).getTime() - now) / 1000));
  const remind = async () => {
    if (!query.election || !isAdmin) return;
    setBusy(true); setError('');
    try { await reminderApi.create(user!, { electionId: id, title: 'Voting opens: ' + query.election.title, scheduledFor: query.election.startDate }); setReminded(true); }
    catch (err: any) { setError(err.message || 'Couldn’t schedule this reminder.'); } finally { setBusy(false); }
  };
  return <Screen title={remaining ? 'A decision worth waiting for.' : 'Check your election.'} subtitle={query.election?.title} onBack={() => goBack(navigation)}>
    {!id ? <ScopePicker kind="election" onSelect={setId} /> : <DataState loading={query.loading} error={query.error} onRetry={() => void query.refresh()}>
      <StatGrid items={[{ label: 'Days', value: Math.floor(remaining / 86400) }, { label: 'Hours', value: Math.floor(remaining / 3600) % 24 }, { label: 'Minutes', value: Math.floor(remaining / 60) % 60 }, { label: 'Seconds', value: remaining % 60 }]} />
      <Card title="Mark your calendar"><DetailRow label="Opens" value={formatDate(query.election?.startDate)} /><DetailRow label="Closes" value={formatDate(query.election?.endDate)} /></Card>
      {remaining > 0 && (isAdmin ? (
        <Button loading={busy} disabled={reminded} onPress={remind}>{reminded ? 'Reminder scheduled' : 'Schedule opening reminder'}</Button>
      ) : (
        <Notice tone="info" title="Election reminders">
          Opening reminders are scheduled by your election administrator. Check back here or add this opening time to your personal calendar.
        </Notice>
      ))}
      <Button variant="secondary" onPress={() => navigation.navigate('ElectionDetails', { electionId: id })}>View election details</Button>
      {!!error && <Notice tone="error">{error}</Notice>}
    </DataState>}
  </Screen>;
}
