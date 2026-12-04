import { goBack } from '../../navigation/helpers';
import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { systemApi } from '../../api/admin';
import { Screen } from '../../components/ui/Screen';
import { FormSection, ToggleRow, DataState, Notice } from '../../components/ui/Details';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import { humanize } from '../../utils/format';

export function FeatureFlagsScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const query = useQuery({ queryKey: ['feature-flags', user?.uid], queryFn: () => systemApi.getFeatureFlags(user!), enabled: !!user });
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  useEffect(() => { if (query.data) setFlags(query.data.flags); }, [query.data]);
  const changed = Object.keys(flags).filter(key => flags[key] !== query.data?.flags[key]);
  const save = async () => {
    setSaving(true); setError(''); setMessage('');
    try { for (const key of changed) await systemApi.updateFeatureFlag(user!, { key, enabled: flags[key] }); await query.refetch(); setMessage('Feature flags saved.'); }
    catch (err: any) { setError(err.message || 'Some changes may not have been saved. Review the flags and try again.'); } finally { setSaving(false); }
  };
  return <Screen title="Feature controls" subtitle="Manage the flags configured on your platform." onBack={() => goBack(navigation)}
    footer={query.data && <Button size="lg" loading={saving} disabled={!changed.length} onPress={save}>Save {changed.length || ''} {changed.length === 1 ? 'change' : 'changes'}</Button>}>
    <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
      {Object.keys(flags).length ? <FormSection title="Configured features">{Object.keys(flags).map(key => <ToggleRow key={key} title={humanize(key.replace(/([a-z])([A-Z])/g, '$1 $2'))}
        description={query.data?.flagDetails?.find(item => item.key === key)?.description || key} value={!!flags[key]} disabled={saving} onValueChange={value => { setFlags(previous => ({ ...previous, [key]: value })); setMessage(''); }} />)}</FormSection>
        : <EmptyState title="No feature flags configured" message="Flags will appear here when they’re added to the platform." />}
      <Notice>Flag changes are saved only when you confirm them below. Review the affected feature before changing a platform setting.</Notice>
      {!!message && <Notice tone="success">{message}</Notice>}{!!error && <Notice tone="error">{error}</Notice>}
    </DataState>
  </Screen>;
}
