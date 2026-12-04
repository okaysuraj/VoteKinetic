import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { Building2 } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/organizations';
import { CollectionScreen } from '../../components/ui/CollectionScreen';
import { Card } from '../../components/ui/Card';
import { ListRow } from '../../components/ui/ListRow';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { FormSection, Notice } from '../../components/ui/Details';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { COLORS } from '../../theme';

export function OrganizationListSuperAdminScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const query = useQuery({ queryKey: ['organizations', user?.uid], queryFn: () => organizationApi.list(user!), enabled: !!user });
  const [search, setSearch] = useState('');
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const create = async () => {
    setSaving(true); setError('');
    try { await organizationApi.create(user!, { name: name.trim(), domain: domain.trim() || undefined }); await query.refetch(); setAdding(false); setName(''); setDomain(''); }
    catch (err: any) { setError(err.message || 'Couldn’t create this organization.'); } finally { setSaving(false); }
  };
  const data = (query.data?.organizations || []).filter(org => (org.name + ' ' + org.domain).toLowerCase().includes(search.toLowerCase()));
  return <CollectionScreen title="Organizations" subtitle="Every workspace on your platform." data={data} keyExtractor={org => org.id}
    loading={query.isLoading} error={query.error?.message} refreshing={query.isRefetching} onRefresh={() => void query.refetch()}
    emptyTitle={search ? 'No matching organizations' : 'Welcome to your platform.'} emptyMessage="Create an organization to begin."
    bottom={<MobileBottomNav role="super-admin" currentScreen="OrganizationListSuperAdmin" onNavigate={screen => navigation.navigate(screen)} />}
    renderItem={org => <Card><ListRow title={org.name} subtitle={org.domain || 'Organization workspace'} icon={<Building2 size={22} color={COLORS.civicBlue} />}
      onPress={() => navigation.navigate('OrganizationDetailsSuperAdmin', { organizationId: org.id })} last /></Card>}>
    <TextField value={search} onChangeText={setSearch} placeholder="Search organizations" accessibilityLabel="Search organizations" />
    <Button variant="secondary" onPress={() => setAdding(!adding)}>{adding ? 'Close organization form' : 'Create organization'}</Button>
    {adding && <FormSection title="New organization"><TextField label="Organization name" value={name} onChangeText={setName} />
      <TextField label="Domain (optional)" value={domain} onChangeText={setDomain} autoCapitalize="none" placeholder="organization.org" />
      <Button loading={saving} disabled={name.trim().length < 2} onPress={create}>Create organization</Button>
    </FormSection>}
    {!!error && <Notice tone="error">{error}</Notice>}
  </CollectionScreen>;
}
