import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { broadcastApi } from '../../api/notifications';
import { electionApi } from '../../api/elections';
import { organizationApi } from '../../api/organizations';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { TextField } from '../../components/ui/TextField';
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { ChoiceRow, FormSection, ToggleRow, DataState, Notice } from '../../components/ui/Details';
import { EmptyState } from '../../components/ui/EmptyState';
import { TYPE } from '../../theme';
import { formatDate, humanize } from '../../utils/format';

type AudienceType = 'all' | 'election-specific' | 'org-specific';

export function BroadcastScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const [tab, setTab] = useState('compose');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [urgent, setUrgent] = useState(false);
  const [audience, setAudience] = useState<AudienceType>('all');
  const [electionId, setElectionId] = useState<string>('');
  const [orgId, setOrgId] = useState<string>('');
  const [channels, setChannels] = useState<{ 'in-app': boolean; email: boolean; push: boolean }>({
    'in-app': true,
    email: true,
    push: false,
  });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const history = useQuery({
    queryKey: ['broadcasts', user?.uid],
    queryFn: () => broadcastApi.list(user!),
    enabled: !!user && tab === 'history',
  });

  const electionsQuery = useQuery({
    queryKey: ['broadcast-elections', user?.uid],
    queryFn: () => electionApi.listAll(user!),
    enabled: !!user && tab === 'compose' && audience === 'election-specific',
  });

  const orgsQuery = useQuery({
    queryKey: ['broadcast-orgs', user?.uid],
    queryFn: () => organizationApi.list(user!),
    enabled: !!user && tab === 'compose' && audience === 'org-specific',
  });

  const selectedChannels = (Object.entries(channels) as Array<[keyof typeof channels, boolean]>)
    .filter(([, enabled]) => enabled)
    .map(([name]) => name);

  const audienceReady =
    audience === 'all' ||
    (audience === 'election-specific' && !!electionId) ||
    (audience === 'org-specific' && !!orgId);

  const canSend = !!title.trim() && !!content.trim() && selectedChannels.length > 0 && audienceReady && !sending;

  const send = async () => {
    if (!user || !canSend) return;
    setSending(true);
    setError('');
    setSuccessMsg('');
    try {
      const res = await broadcastApi.create(user, {
        title: title.trim(),
        content: content.trim(),
        type: urgent ? 'alert' : 'announcement',
        audience,
        electionId: audience === 'election-specific' ? electionId : null,
        orgId: audience === 'org-specific' ? orgId : null,
        channels: selectedChannels,
      });
      const count = res?.deliveredCount ?? res?.broadcast?.deliveredCount;
      setSuccessMsg(
        count != null
          ? `Announcement delivered to ${count} recipient${count === 1 ? '' : 's'}.`
          : 'Announcement sent.',
      );
      setTitle('');
      setContent('');
      setTab('history');
      void history.refetch();
    } catch (err: any) {
      setError(err.message || 'Couldn’t send this announcement.');
    } finally {
      setSending(false);
    }
  };

  return (
    <Screen
      title="Keep people in the loop."
      subtitle="Share election news and important reminders."
      onBack={() => goBack(navigation)}
      footer={
        tab === 'compose' && (
          <ConfirmAction
            size="lg"
            disabled={!canSend}
            loading={sending}
            destructive={false}
            title="Send this announcement?"
            message={`This message will be delivered via ${selectedChannels.join(', ')} to the selected audience.`}
            confirmLabel="Send announcement"
            onConfirm={() => void send()}
          >
            Send announcement
          </ConfirmAction>
        )
      }
    >
      <SegmentedControl
        value={tab}
        onChange={setTab}
        options={[
          { value: 'compose', label: 'Compose' },
          { value: 'history', label: 'Sent' },
        ]}
      />

      {!!successMsg && <Notice tone="success" title="Broadcast sent">{successMsg}</Notice>}
      {!!error && <Notice tone="error">{error}</Notice>}

      {tab === 'compose' ? (
        <>
          <FormSection title="Your message">
            <TextField label="Subject" value={title} onChangeText={setTitle} placeholder="A short, clear headline" />
            <TextField
              label="Message"
              value={content}
              onChangeText={setContent}
              multiline
              placeholder="What do voters need to know?"
              style={{ minHeight: 160, textAlignVertical: 'top' }}
            />
            <ToggleRow
              title="Mark as important"
              description="Reserve this for time-sensitive alerts."
              value={urgent}
              onValueChange={setUrgent}
            />
          </FormSection>

          <FormSection title="Audience">
            <SegmentedControl
              value={audience}
              onChange={value => setAudience(value as AudienceType)}
              options={[
                { value: 'all', label: 'All' },
                { value: 'election-specific', label: 'Election' },
                { value: 'org-specific', label: 'Org' },
              ]}
            />
            {audience === 'election-specific' && (
              <DataState
                loading={electionsQuery.isLoading}
                error={electionsQuery.error?.message}
                onRetry={() => void electionsQuery.refetch()}
              >
                <View style={{ gap: 10 }}>
                  {(electionsQuery.data?.elections || []).map((item: any) => (
                    <ChoiceRow
                      key={item.id}
                      title={item.title}
                      description={humanize(item.status)}
                      selected={electionId === item.id}
                      onPress={() => setElectionId(item.id)}
                    />
                  ))}
                  {!electionsQuery.data?.elections?.length && (
                    <Text style={TYPE.secondary}>No elections available to target.</Text>
                  )}
                </View>
              </DataState>
            )}
            {audience === 'org-specific' && (
              <DataState
                loading={orgsQuery.isLoading}
                error={orgsQuery.error?.message}
                onRetry={() => void orgsQuery.refetch()}
              >
                <View style={{ gap: 10 }}>
                  {(orgsQuery.data?.organizations || []).map((item: any) => (
                    <ChoiceRow
                      key={item.id}
                      title={item.name}
                      description={item.domain}
                      selected={orgId === item.id}
                      onPress={() => setOrgId(item.id)}
                    />
                  ))}
                  {!orgsQuery.data?.organizations?.length && (
                    <Text style={TYPE.secondary}>No organizations available to target.</Text>
                  )}
                </View>
              </DataState>
            )}
          </FormSection>

          <FormSection title="Delivery channels">
            <ToggleRow
              title="In-app inbox"
              description="Deliver directly to each voter’s notification feed."
              value={channels['in-app']}
              onValueChange={val => setChannels(prev => ({ ...prev, 'in-app': val }))}
            />
            <ToggleRow
              title="Email"
              description="Include email delivery channel metadata."
              value={channels.email}
              onValueChange={val => setChannels(prev => ({ ...prev, email: val }))}
            />
            <ToggleRow
              title="Push notification"
              description="Include mobile push channel metadata."
              value={channels.push}
              onValueChange={val => setChannels(prev => ({ ...prev, push: val }))}
            />
            {selectedChannels.length === 0 && (
              <Notice tone="warning">Select at least one delivery channel.</Notice>
            )}
          </FormSection>
        </>
      ) : (
        <DataState loading={history.isLoading} error={history.error?.message} onRetry={() => void history.refetch()}>
          {(history.data?.broadcasts || []).map(item => (
            <Card key={item.id} title={item.title}>
              <Text style={TYPE.secondary}>{item.content}</Text>
              <Text style={[TYPE.caption, { marginTop: 12 }]}>
                {humanize(item.audience || 'all')} · {formatDate(item.createdAt)}
              </Text>
            </Card>
          ))}
          {!history.data?.broadcasts?.length && (
            <EmptyState title="No announcements sent" message="Your sent messages will appear here." />
          )}
        </DataState>
      )}
    </Screen>
  );
}
