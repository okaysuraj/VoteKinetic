import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { useElection } from '../../hooks/useElections';
import { Screen } from '../../components/ui/Screen';
import { ScopePicker } from '../../components/ScopePicker';
import { FormSection, Notice } from '../../components/ui/Details';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { SegmentedControl } from '../../components/ui/SegmentedControl';

export function VoterImportScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const [id, setId] = useState(params?.electionId);
  const { election } = useElection(id);
  const [mode, setMode] = useState('single');
  const [email, setEmail] = useState('');
  const [csv, setCsv] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const save = async () => {
    setBusy(true); setError(''); setSuccess('');
    try {
      const result = mode === 'single' ? await adminApi.addVoter(user!, id, email.trim().toLowerCase()) : await adminApi.importVoters(user!, id, csv.trim());
      setSuccess(result.message || (mode === 'single' ? 'Voter added to this election.' : 'Your voter list has been processed.'));
      setEmail(''); setCsv('');
    } catch (err: any) { setError(err.message || 'Couldn’t add these voters.'); } finally { setBusy(false); }
  };
  return <Screen title="Make room for every voice." subtitle={election?.title || 'Choose which election these voters can join.'} onBack={() => goBack(navigation)}
    footer={id && <Button size="lg" loading={busy} disabled={mode === 'single' ? !validEmail : !csv.trim()} onPress={save}>{mode === 'single' ? 'Add voter' : 'Import voter list'}</Button>}>
    {!id ? <ScopePicker kind="election" onSelect={setId} /> : <>
      <Button variant="ghost" onPress={() => { setId(undefined); setSuccess(''); }}>Choose another election</Button>
      <SegmentedControl value={mode} onChange={setMode} options={[{ value: 'single', label: 'One person' }, { value: 'bulk', label: 'Import a list' }]} />
      <FormSection title={mode === 'single' ? 'Voter details' : 'Paste your CSV'}>
        {mode === 'single' ? <TextField label="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholder="voter@example.com"
          error={email.length > 0 && !validEmail ? 'Enter a valid email address.' : undefined} />
          : <TextField label="CSV contents" value={csv} onChangeText={setCsv} multiline autoCapitalize="none" autoCorrect={false} placeholder={'email\nvoter@example.com'} helperText="Include an email column and one voter per row." style={{ minHeight: 200, textAlignVertical: 'top' }} />}
      </FormSection>
      <Notice>Adding a voter here grants access to this election. Use your organization’s approved voter list.</Notice>
      {!!success && <Notice tone="success">{success}</Notice>}{!!error && <Notice tone="error">{error}</Notice>}
    </>}
  </Screen>;
}
