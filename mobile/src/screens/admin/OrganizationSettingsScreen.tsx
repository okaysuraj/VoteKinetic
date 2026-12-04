import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/organizations';
import { ScopePicker } from '../../components/ScopePicker';
import { Screen } from '../../components/ui/Screen';
import { FormSection, DataState, Notice } from '../../components/ui/Details';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';

export function OrganizationSettingsScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const client = useQueryClient();
  const [id, setId] = useState(params?.organizationId || params?.orgId);
  const query = useQuery({ queryKey: ['organization', id, user?.uid], queryFn: () => organizationApi.getById(user!, id), enabled: !!user && !!id });
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [timezone, setTimezone] = useState('');
  const [currency, setCurrency] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  useEffect(() => { const org = query.data?.organization; if (org) { setName(org.name || ''); setDomain(org.domain || ''); setTimezone(org.timezone || 'UTC'); setCurrency(org.currency || 'USD'); } }, [query.data]);
  const save = async () => {
    setSaving(true); setError(''); setSaved(false);
    try {
      await organizationApi.update(user!, id, { name: name.trim(), domain: domain.trim(), timezone: timezone.trim(), currency: currency.trim().toUpperCase() });
      void client.invalidateQueries({ queryKey: ['organizations'] }); void client.invalidateQueries({ queryKey: ['organization', id] }); setSaved(true);
    } catch (err: any) { setError(err.message || 'Couldn’t save your changes.'); } finally { setSaving(false); }
  };
  return <Screen title="Organization settings" subtitle="The details that make this workspace yours." onBack={() => goBack(navigation)}
    footer={id && query.data && <Button size="lg" disabled={name.trim().length < 2 || !timezone.trim() || saving} loading={saving} onPress={save}>Save changes</Button>}>
    {!id ? <ScopePicker kind="organization" onSelect={setId} /> : <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
      <FormSection title="General">
        <TextField label="Organization name" value={name} onChangeText={value => { setName(value); setSaved(false); }} />
        <TextField label="Domain" value={domain} onChangeText={setDomain} placeholder="organization.org" autoCapitalize="none" autoCorrect={false} />
      </FormSection>
      <FormSection title="Regional preferences">
        <TextField label="Time zone" value={timezone} onChangeText={setTimezone} autoCapitalize="none" placeholder="Asia/Kolkata" helperText="Use an IANA time zone, such as Europe/London." />
        <TextField label="Currency code" value={currency} onChangeText={setCurrency} autoCapitalize="characters" maxLength={3} placeholder="USD" />
      </FormSection>
      {saved && <Notice tone="success">Your organization settings have been saved.</Notice>}{!!error && <Notice tone="error">{error}</Notice>}
    </DataState>}
  </Screen>;
}
