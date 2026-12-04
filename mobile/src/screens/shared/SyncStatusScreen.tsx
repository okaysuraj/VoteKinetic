import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { CloudUpload } from 'lucide-react-native';
import * as Network from 'expo-network';
import { OfflineSyncService } from '../../services/offlineSync';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { DataState, DetailRow, Notice } from '../../components/ui/Details';
import { COLORS } from '../../theme';

export function SyncStatusScreen() {
  const navigation = useNavigation<any>();
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState('');
  const query = useQuery({ queryKey: ['offline-status'], queryFn: async () => ({ pending: await OfflineSyncService.pendingCount(), network: await Network.getNetworkStateAsync() }) });
  const sync = async () => {
    setSyncing(true); setError('');
    try { await OfflineSyncService.syncQueue(); await query.refetch(); }
    catch (err: any) { setError(err.message || 'Couldn’t synchronize. Try again when connected.'); } finally { setSyncing(false); }
  };
  return <Screen title="Offline ballots" subtitle="Check ballots waiting on this device." onBack={() => goBack(navigation)}>
    <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
      <StatusHero icon={<CloudUpload size={38} color={COLORS.civicBlue} />} title={query.data?.pending ? 'Waiting for a connection.' : 'Nothing waiting to send.'}
        message="Ballots saved offline are encrypted. They can be submitted only while the election and voting token are still valid." />
      <Card><DetailRow label="Connection" value={query.data?.network.isConnected ? 'Connected' : 'Offline'} /><DetailRow label="Waiting ballots" value={query.data?.pending} /></Card>
      <Button loading={syncing} disabled={!query.data?.network.isConnected || !query.data?.pending} onPress={sync}>Check and sync ballots</Button>
      {!!error && <Notice tone="error">{error}</Notice>}
    </DataState>
  </Screen>;
}
