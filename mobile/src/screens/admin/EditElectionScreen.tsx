import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { Copy, PauseCircle, Trash2 } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { adminApi } from '../../api/admin';
import { electionApi } from '../../api/elections';
import { Screen } from '../../components/ui/Screen';
import { FormSection, ChoiceRow, DataState, Notice } from '../../components/ui/Details';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { ScopePicker } from '../../components/ScopePicker';
import { COLORS } from '../../theme';
import { humanize, parseLocalDateTime } from '../../utils/format';

function toLocalInput(value?: string): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function EditElectionScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const client = useQueryClient();
  const [id, setId] = useState(params?.electionId);
  const query = useElection(id);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('SINGLE_CHOICE');
  const [startInput, setStartInput] = useState('');
  const [endInput, setEndInput] = useState('');
  const [status, setStatus] = useState('DRAFT');
  const [saving, setSaving] = useState(false);
  const [pausing, setPausing] = useState(false);
  const [cloning, setCloning] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (query.election) {
      setTitle(query.election.title);
      setDescription(query.election.description || '');
      setType(query.election.type || 'SINGLE_CHOICE');
      setStartInput(toLocalInput(query.election.startDate));
      setEndInput(toLocalInput(query.election.endDate));
      setStatus(query.election.status);
    }
  }, [query.election]);

  const startDate = parseLocalDateTime(startInput);
  const endDate = parseLocalDateTime(endInput);
  const datesValid = !!startDate && !!endDate && endDate > startDate;
  const canSave = !saving && !pausing && !cloning && !deleting && title.trim().length >= 3 && datesValid;

  const pauseElection = async () => {
    if (!user || !id || pausing) return;
    setPausing(true);
    setError('');
    setMessage('');
    try {
      await adminApi.pauseElection(user, id);
      setStatus('PAUSED');
      await client.invalidateQueries({ queryKey: ['elections'] });
      await client.invalidateQueries({ queryKey: ['election', id] });
      setMessage('Election paused. New ballot submissions are temporarily halted.');
    } catch (err: any) {
      setError(err.message || 'Couldn’t pause this election.');
    } finally {
      setPausing(false);
    }
  };

  const save = async () => {
    if (!user || !id || !startDate || !endDate) return;
    setSaving(true);
    setError('');
    try {
      await electionApi.update(user, id, {
        title: title.trim(),
        description: description.trim(),
        type,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      });
      if (status !== query.election?.status) {
        await electionApi.updateStatus(user, id, status);
      }
      await client.invalidateQueries({ queryKey: ['elections'] });
      await client.invalidateQueries({ queryKey: ['election', id] });
      goBack(navigation);
    } catch (err: any) {
      setError(err.message || 'Couldn’t save these changes.');
    } finally {
      setSaving(false);
    }
  };

  const cloneElection = async () => {
    if (!user || !id || cloning) return;
    setCloning(true);
    setError('');
    try {
      const res: any = await electionApi.clone(user, id);
      await client.invalidateQueries({ queryKey: ['elections'] });
      const newId = res?.election?.id || res?.id;
      if (newId) {
        navigation.replace('EditElection', { electionId: newId });
      } else {
        navigation.navigate('ElectionsList');
      }
    } catch (err: any) {
      setError(err.message || 'Couldn’t clone this election.');
    } finally {
      setCloning(false);
    }
  };

  const deleteElection = async () => {
    if (!user || !id || deleting) return;
    setDeleting(true);
    setError('');
    try {
      await electionApi.delete(user, id);
      await client.invalidateQueries({ queryKey: ['elections'] });
      navigation.navigate('ElectionsList');
    } catch (err: any) {
      setError(err.message || 'Couldn’t delete this election.');
    } finally {
      setDeleting(false);
    }
  };

  const final = ['CLOSED', 'CANCELLED'].includes(status) && status !== query.election?.status;
  const saveButton = final ? (
    <ConfirmAction
      size="lg"
      disabled={!canSave}
      title={status === 'CLOSED' ? 'Close voting?' : 'Cancel this election?'}
      message="Voters will no longer be able to cast ballots in this election."
      confirmLabel="Save election status"
      onConfirm={() => void save()}
    >
      Save changes
    </ConfirmAction>
  ) : (
    <Button size="lg" loading={saving} disabled={!canSave} onPress={() => void save()}>
      Save changes
    </Button>
  );

  return (
    <Screen
      title="Election details"
      subtitle="Keep your election clear and up to date."
      onBack={() => goBack(navigation)}
      footer={id && query.election && saveButton}
    >
      {!id ? (
        <ScopePicker kind="election" onSelect={setId} />
      ) : (
        <DataState loading={query.loading} error={query.error} onRetry={() => void query.refresh()}>
          <FormSection title="About this election">
            <TextField label="Election name" value={title} onChangeText={setTitle} />
            <TextField
              label="Description"
              value={description}
              onChangeText={setDescription}
              multiline
              style={{ minHeight: 110, textAlignVertical: 'top' }}
            />
          </FormSection>

          <FormSection title="Voting method">
            <SegmentedControl
              value={type}
              onChange={setType}
              options={[
                { value: 'SINGLE_CHOICE', label: 'Single choice' },
                { value: 'MULTI_CHOICE', label: 'Multi-choice' },
                { value: 'RANKED', label: 'Ranked' },
              ]}
            />
          </FormSection>

          <FormSection title="Schedule">
            <TextField
              label="Opens"
              placeholder="YYYY-MM-DD HH:mm"
              value={startInput}
              onChangeText={setStartInput}
              autoCapitalize="none"
              autoCorrect={false}
              helperText={startDate ? startDate.toLocaleString() : 'Format: YYYY-MM-DD HH:mm'}
              error={startInput && !startDate ? 'Enter a valid date and time.' : undefined}
            />
            <TextField
              label="Closes"
              placeholder="YYYY-MM-DD HH:mm"
              value={endInput}
              onChangeText={setEndInput}
              autoCapitalize="none"
              autoCorrect={false}
              helperText={endDate?.toLocaleString()}
              error={
                endInput && !endDate
                  ? 'Enter a valid date and time.'
                  : endDate && startDate && endDate <= startDate
                    ? 'Closing time must be after opening time.'
                    : undefined
              }
            />
          </FormSection>

          <View style={{ gap: 10 }}>
            {['DRAFT', 'ACTIVE', 'PAUSED', 'CLOSED', 'CANCELLED'].map(value => (
              <ChoiceRow
                key={value}
                title={humanize(value)}
                selected={status === value}
                onPress={() => setStatus(value)}
                description={
                  value === 'ACTIVE'
                    ? 'Allow eligible voters to cast ballots during the scheduled window.'
                    : value === 'PAUSED'
                      ? 'Temporarily stop new votes.'
                      : undefined
                }
              />
            ))}
          </View>

          <Button
            variant="secondary"
            onPress={() => navigation.navigate('CandidateList', { electionId: id })}
          >
            Manage candidates
          </Button>

          <FormSection title="Election actions">
            {query.election?.status === 'ACTIVE' && (
              <ConfirmAction
                variant="outline"
                destructive
                loading={pausing}
                disabled={saving || cloning || deleting}
                iconLeft={<PauseCircle size={17} color={COLORS.civicRed} />}
                title="Emergency pause this election?"
                message="Voting will stop immediately until you reactivate this election. Already cast ballots remain intact."
                confirmLabel="Emergency pause"
                onConfirm={() => void pauseElection()}
              >
                Emergency pause
              </ConfirmAction>
            )}
            <Button
              variant="secondary"
              loading={cloning}
              disabled={saving || pausing || deleting}
              iconLeft={<Copy size={17} color={COLORS.ink} />}
              onPress={() => void cloneElection()}
            >
              Clone election
            </Button>
            <ConfirmAction
              variant="outline"
              destructive
              loading={deleting}
              disabled={saving || pausing || cloning}
              iconLeft={<Trash2 size={17} color={COLORS.civicRed} />}
              title="Delete this election?"
              message="This permanently removes the election, its candidates, and related records. This cannot be undone."
              confirmLabel="Delete election"
              onConfirm={() => void deleteElection()}
            >
              Delete election
            </ConfirmAction>
          </FormSection>

          {!!message && <Notice tone="success">{message}</Notice>}
          {!!error && <Notice tone="error">{error}</Notice>}
        </DataState>
      )}
    </Screen>
  );
}
