import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { CollectionScreen } from '../../components/ui/CollectionScreen';
import { Card } from '../../components/ui/Card';
import { TextField } from '../../components/ui/TextField';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { Notice } from '../../components/ui/Details';
import { formatDate, humanize } from '../../utils/format';
import { TYPE } from '../../theme';

export function AbuseDetectionScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const query = useQuery({ queryKey: ['abuse-reports', user?.uid], queryFn: () => adminApi.getAbuseReports(user!), enabled: !!user });
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const resolve = async (id: string) => {
    setBusy(id); setError('');
    try { await adminApi.resolveAbuseReport(user!, id, 'Reviewed and resolved by platform administrator'); await query.refetch(); }
    catch (err: any) { setError(err.message || 'Couldn’t resolve this report.'); } finally { setBusy(''); }
  };
  const items = (query.data?.reports || []).filter(item => ((item.reason || item.type || '') + ' ' + (item.status || '')).toLowerCase().includes(search.toLowerCase()));
  return <CollectionScreen title="Incident review" subtitle="Review reports and keep track of resolutions." onBack={() => goBack(navigation)} data={items} keyExtractor={(item: any) => item.id}
    loading={query.isLoading} error={query.error?.message} refreshing={query.isRefetching} onRefresh={() => void query.refetch()} emptyTitle="No reports to show" emptyMessage="Incident reports will appear here when available."
    renderItem={(item: any) => <Card title={item.reason || humanize(item.type)}>
      <StatusBadge status={item.status === 'RESOLVED' ? 'verified' : 'pending'} label={humanize(item.status || 'OPEN')} />
      <Text style={[TYPE.secondary, { marginTop: 12 }]}>{formatDate(item.createdAt)}</Text>
      {!!item.ipAddress && <Text style={[TYPE.caption, { marginTop: 8 }]}>Source: {item.ipAddress}</Text>}
      {item.status !== 'RESOLVED' && <ConfirmAction variant="secondary" size="sm" disabled={!!busy} destructive={false} title="Mark this report resolved?" message="Confirm that you’ve reviewed this incident."
        confirmLabel="Mark resolved" onConfirm={() => void resolve(item.id)}>Mark resolved</ConfirmAction>}
    </Card>}>
    <TextField value={search} onChangeText={setSearch} placeholder="Search reports" accessibilityLabel="Search incident reports" />
    {!!error && <Notice tone="error">{error}</Notice>}
  </CollectionScreen>;
}
