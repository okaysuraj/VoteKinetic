import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { reminderApi } from '../../api/notifications';
import { Screen } from '../../components/ui/Screen';
import { ScopePicker } from '../../components/ScopePicker';
import { Card } from '../../components/ui/Card';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { FormSection, DataState, Notice } from '../../components/ui/Details';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatDate, parseLocalDateTime } from '../../utils/format';
import { TYPE } from '../../theme';

export function ReminderSchedulingScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const [id, setId] = useState(params?.electionId);
  const [message, setMessage] = useState('');
  const [when, setWhen] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const scheduled = parseLocalDateTime(when);
  const query = useQuery({ queryKey: ['reminders', id, user?.uid], queryFn: () => reminderApi.list(user!, id), enabled: !!user && !!id });
  const change = async (reminderId?: string) => {
    setBusy(true); setError('');
    try {
      if (reminderId) await reminderApi.delete(user!, reminderId);
      else { await reminderApi.create(user!, { electionId: id, title: message.trim(), message: message.trim(), scheduledAt: scheduled!.toISOString(), scheduledFor: scheduled!.toISOString() }); setMessage(''); setWhen(''); }
      await query.refetch();
    } catch (err: any) { setError(err.message || 'Couldn’t update this reminder.'); } finally { setBusy(false); }
  };
  return <Screen title="A timely nudge." subtitle="Help voters find a moment to take part." onBack={() => goBack(navigation)}>
    {!id ? <ScopePicker kind="election" onSelect={setId} /> : <>
      <FormSection title="Schedule a reminder">
        <TextField label="Message" value={message} onChangeText={setMessage} placeholder="Voting closes tomorrow. Make your choice." multiline />
        <TextField label="Send at" value={when} onChangeText={setWhen} placeholder="YYYY-MM-DD HH:mm" helperText={scheduled ? formatDate(scheduled) : 'Uses your local time zone.'}
          error={when && (!scheduled || scheduled.getTime() <= Date.now()) ? 'Choose a valid time in the future.' : undefined} />
        <Button loading={busy} disabled={!message.trim() || !scheduled || scheduled.getTime() <= Date.now()} onPress={() => void change()}>Schedule reminder</Button>
      </FormSection>
      <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
        {(query.data?.reminders || []).map(item => <Card key={item.id} title={item.title || item.message}>
          <Text style={TYPE.secondary}>{formatDate(item.scheduledFor || item.scheduledAt)}</Text>
          <ConfirmAction variant="ghost" size="sm" disabled={busy} title="Cancel this reminder?" message="This scheduled reminder will be removed."
            confirmLabel="Cancel reminder" onConfirm={() => void change(item.id)}>Cancel reminder</ConfirmAction>
        </Card>)}
        {!query.data?.reminders?.length && <EmptyState title="No reminders scheduled" message="Create one above when you know the right time." />}
      </DataState>
      {!!error && <Notice tone="error">{error}</Notice>}
    </>}
  </Screen>;
}
