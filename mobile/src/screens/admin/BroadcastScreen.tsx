import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { broadcastApi } from '../../api/notifications';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { FormSection, ToggleRow, DataState, Notice } from '../../components/ui/Details';
import { EmptyState } from '../../components/ui/EmptyState';
import { TYPE } from '../../theme';
import { formatDate } from '../../utils/format';

export function BroadcastScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const [tab, setTab] = useState('compose');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [urgent, setUrgent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const history = useQuery({ queryKey: ['broadcasts', user?.uid], queryFn: () => broadcastApi.list(user!), enabled: !!user && tab === 'history' });
  const send = async () => {
    setSending(true); setError('');
    try {
      await broadcastApi.create(user!, { title: title.trim(), content: content.trim(), type: urgent ? 'ALERT' : 'ANNOUNCEMENT', audience: 'ALL_ELECTORS', channels: ['in-app', 'push', 'email'] });
      setTitle(''); setContent(''); setTab('history'); void history.refetch();
    } catch (err: any) { setError(err.message || 'Couldn’t send this announcement.'); } finally { setSending(false); }
  };
  return <Screen title="Keep people in the loop." subtitle="Share election news and important reminders." onBack={() => goBack(navigation)}
    footer={tab === 'compose' && <ConfirmAction size="lg" disabled={!title.trim() || !content.trim() || sending} loading={sending} destructive={false}
      title="Send this announcement?" message="This message will be sent to all voters in the selected audience." confirmLabel="Send announcement" onConfirm={() => void send()}>Send announcement</ConfirmAction>}>
    <SegmentedControl value={tab} onChange={setTab} options={[{ value: 'compose', label: 'Compose' }, { value: 'history', label: 'Sent' }]} />
    {tab === 'compose' ? <>
      <FormSection title="Your message"><TextField label="Subject" value={title} onChangeText={setTitle} placeholder="A short, clear headline" />
        <TextField label="Message" value={content} onChangeText={setContent} multiline placeholder="What do voters need to know?" style={{ minHeight: 180, textAlignVertical: 'top' }} />
        <ToggleRow title="Mark as important" description="Reserve this for time-sensitive updates." value={urgent} onValueChange={setUrgent} />
      </FormSection><Notice title="Audience">All voters. Review the message before sending.</Notice>
    </> : <DataState loading={history.isLoading} error={history.error?.message} onRetry={() => void history.refetch()}>
      {(history.data?.broadcasts || []).map(item => <Card key={item.id} title={item.title}><Text style={TYPE.secondary}>{item.content}</Text><Text style={[TYPE.caption, { marginTop: 16 }]}>{formatDate(item.createdAt)}</Text></Card>)}
      {!history.data?.broadcasts?.length && <EmptyState title="No announcements sent" message="Your sent messages will appear here." />}
    </DataState>}
    {!!error && <Notice tone="error">{error}</Notice>}
  </Screen>;
}
