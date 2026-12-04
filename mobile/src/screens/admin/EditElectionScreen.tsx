import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { electionApi } from '../../api/elections';
import { Screen } from '../../components/ui/Screen';
import { FormSection, ChoiceRow, DataState, Notice } from '../../components/ui/Details';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { ScopePicker } from '../../components/ScopePicker';
import { humanize } from '../../utils/format';

export function EditElectionScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const client = useQueryClient();
  const [id, setId] = useState(params?.electionId);
  const query = useElection(id);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('DRAFT');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { if (query.election) { setTitle(query.election.title); setDescription(query.election.description || ''); setStatus(query.election.status); } }, [query.election]);
  const save = async () => {
    setSaving(true); setError('');
    try {
      await electionApi.update(user!, id, { title: title.trim(), description: description.trim() });
      if (status !== query.election?.status) await electionApi.updateStatus(user!, id, status);
      void client.invalidateQueries({ queryKey: ['elections'] }); void client.invalidateQueries({ queryKey: ['election', id] }); goBack(navigation);
    } catch (err: any) { setError(err.message || 'Couldn’t save these changes.'); } finally { setSaving(false); }
  };
  const final = ['CLOSED', 'CANCELLED'].includes(status) && status !== query.election?.status;
  const saveButton = final ? <ConfirmAction size="lg" disabled={saving || title.trim().length < 3} title={status === 'CLOSED' ? 'Close voting?' : 'Cancel this election?'}
    message="Voters will no longer be able to cast ballots in this election." confirmLabel="Save election status" onConfirm={() => void save()}>Save changes</ConfirmAction>
    : <Button size="lg" loading={saving} disabled={title.trim().length < 3} onPress={save}>Save changes</Button>;
  return <Screen title="Election details" subtitle="Keep your election clear and up to date." onBack={() => goBack(navigation)} footer={id && query.election && saveButton}>
    {!id ? <ScopePicker kind="election" onSelect={setId} /> : <DataState loading={query.loading} error={query.error} onRetry={() => void query.refresh()}>
      <FormSection title="About this election"><TextField label="Election name" value={title} onChangeText={setTitle} />
        <TextField label="Description" value={description} onChangeText={setDescription} multiline style={{ minHeight: 110, textAlignVertical: 'top' }} /></FormSection>
      {['DRAFT', 'ACTIVE', 'PAUSED', 'CLOSED', 'CANCELLED'].map(value => <ChoiceRow key={value} title={humanize(value)} selected={status === value} onPress={() => setStatus(value)}
        description={value === 'ACTIVE' ? 'Allow eligible voters to cast ballots during the scheduled window.' : value === 'PAUSED' ? 'Temporarily stop new votes.' : undefined} />)}
      <Button variant="secondary" onPress={() => navigation.navigate('CandidateList', { electionId: id })}>Manage candidates</Button>
      {!!error && <Notice tone="error">{error}</Notice>}
    </DataState>}
  </Screen>;
}
