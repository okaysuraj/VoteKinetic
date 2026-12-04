import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { CollectionScreen } from '../../components/ui/CollectionScreen';
import { Card } from '../../components/ui/Card';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Notice } from '../../components/ui/Details';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { TYPE, navigationRole } from '../../theme';
import { formatDate } from '../../utils/format';

export function VoterRegistryScreen() {
  const navigation = useNavigation<any>();
  const { user, role } = useAuth();
  const query = useQuery({ queryKey: ['registry', user?.uid], queryFn: () => adminApi.getUsers(user!), enabled: !!user });
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const block = async (id: string) => {
    setBusy(id); setError('');
    try { await adminApi.blockVoter(user!, id, 'Administrative suspension'); await query.refetch(); }
    catch (err: any) { setError(err.message || 'Couldn’t suspend this account.'); } finally { setBusy(''); }
  };
  const items = (query.data || []).filter((voter: any) => ((voter.displayName || '') + ' ' + voter.email).toLowerCase().includes(search.toLowerCase()));
  return <CollectionScreen title="Voter registry" subtitle="The people eligible to take part in your elections." data={items} loading={query.isLoading} error={query.error?.message}
    keyExtractor={(voter: any) => voter.id} onRefresh={() => void query.refetch()} refreshing={query.isRefetching} emptyTitle={search ? 'No matching voters' : 'No voters yet'} emptyMessage="Add voters to an election to get started."
    bottom={<MobileBottomNav role={navigationRole(role)} currentScreen="VoterRegistry" onNavigate={screen => navigation.navigate(screen)} />}
    renderItem={(voter: any) => <Card title={voter.displayName || voter.email?.split('@')[0] || 'Voter'}>
      <Text selectable style={TYPE.secondary}>{voter.email}</Text><View style={{ marginTop: 12 }}><StatusBadge status={voter.isActive === false ? 'danger' : 'active'} label={voter.isActive === false ? 'Suspended' : 'Active'} /></View>
      <Text style={[TYPE.caption, { marginTop: 12 }]}>Joined {formatDate(voter.createdAt, false)}</Text>
      {voter.isActive !== false && <ConfirmAction variant="ghost" size="sm" disabled={!!busy} title="Suspend this account?" message="This person will lose access to voting. Review the account before continuing."
        confirmLabel="Suspend account" onConfirm={() => void block(voter.id)}>Suspend account</ConfirmAction>}
    </Card>}>
    <TextField value={search} onChangeText={setSearch} placeholder="Search by name or email" accessibilityLabel="Search voters" />
    <Button variant="secondary" onPress={() => navigation.navigate('VoterImport')}>Add or import voters</Button>
    {!!error && <Notice tone="error">{error}</Notice>}
  </CollectionScreen>;
}
