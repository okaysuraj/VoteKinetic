import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/account';
import { CollectionScreen } from '../../components/ui/CollectionScreen';
import { Card } from '../../components/ui/Card';
import { TextField } from '../../components/ui/TextField';
import { Notice } from '../../components/ui/Details';
import { formatDate, humanize } from '../../utils/format';
import { TYPE } from '../../theme';

export function VoterActivityLogsScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const query = useQuery({ queryKey: ['activity', user?.uid], queryFn: () => userApi.getActivityLogs(user!), enabled: !!user });
  const data = (query.data?.activity || []).filter(item => (item.action || item.type || '').toLowerCase().includes(search.toLowerCase()));
  return <CollectionScreen title="Your account activity" subtitle="A record of the moments that matter." onBack={() => goBack(navigation)} data={data} keyExtractor={(item: any, index) => item.id || String(index)}
    loading={query.isLoading} error={query.error?.message} refreshing={query.isRefetching} onRefresh={() => void query.refetch()} emptyTitle="No activity to show" emptyMessage="Account events will appear here."
    renderItem={(item: any) => <Card title={humanize(item.action || item.type)}><Text style={TYPE.secondary}>{formatDate(item.createdAt)}</Text>{item.ipAddress && <Text style={[TYPE.caption, { marginTop: 8 }]}>IP address: {item.ipAddress}</Text>}</Card>}>
    <TextField value={search} onChangeText={setSearch} placeholder="Search activity" accessibilityLabel="Search account activity" />
    <Notice>If you don’t recognize an event, review your signed-in devices and change your password.</Notice>
  </CollectionScreen>;
}
