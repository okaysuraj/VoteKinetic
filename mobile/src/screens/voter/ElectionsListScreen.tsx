import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { Archive, Plus } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { electionApi, type ElectionSummary } from '../../api/elections';
import { ElectionCard, electionPhase } from '../../components/ElectionCard';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { EmptyState } from '../../components/ui/EmptyState';
import { TextField } from '../../components/ui/TextField';
import { COLORS, TYPE, navigationRole } from '../../theme';

const filters = [{ value: 'active', label: 'Open' }, { value: 'upcoming', label: 'Upcoming' }, { value: 'past', label: 'Past' }];
export function ElectionsListScreen() {
  const navigation = useNavigation<any>();
  const { user, role } = useAuth();
  const navRole = navigationRole(role);
  const canListAll = navRole === 'admin' || navRole === 'super-admin';
  const query = useQuery({
    queryKey: ['elections', canListAll ? 'all' : 'voter-combined', user?.uid],
    enabled: !!user,
    queryFn: async (): Promise<ElectionSummary[]> => {
      if (canListAll) {
        return (await electionApi.listAll(user!)).elections || [];
      }
      const [activeRes, myRes] = await Promise.all([
        electionApi.listActive(user!),
        electionApi.listMyElections(user!).catch(() => ({ elections: [] as ElectionSummary[] })),
      ]);
      const byId = new Map<string, ElectionSummary>();
      for (const item of [...(activeRes.elections || []), ...(myRes.elections || [])]) {
        byId.set(item.id, item);
      }
      return Array.from(byId.values());
    },
  });
  const elections = query.data || [];
  const loading = query.isLoading;
  const error = query.error?.message ?? null;
  const refresh = query.refetch;
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState('active');
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const filtered = elections.filter(election => {
    const phase = electionPhase(election);
    return (phase === filter || filter === 'active' && phase === 'paused' || filter === 'upcoming' && phase === 'draft')
      && `${election.title} ${election.description || ''}`.toLowerCase().includes(search.toLowerCase());
  });
  return <View style={styles.root}>
    <MobileTopBar actions={canListAll ? [{ iconNode: <Plus size={22} color={COLORS.civicBlue} />, label: 'Create election', onPress: () => navigation.navigate('CreateElectionBasicInfo') }] : []} />
    <FlatList data={filtered} keyExtractor={election => election.id} showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.content, { paddingBottom: 130 + insets.bottom }]}
      refreshing={refreshing} onRefresh={async () => { setRefreshing(true); try { await refresh(); } finally { setRefreshing(false); } }}
      ListHeaderComponent={<View style={styles.header}>
        <Text accessibilityRole="header" style={TYPE.largeTitle}>Elections</Text>
        <Text style={TYPE.secondary}>Find your next opportunity to be heard.</Text>
        <TextField placeholder="Search elections" accessibilityLabel="Search elections" value={search} onChangeText={setSearch}
          autoCorrect={false} clearButtonMode="while-editing" />
        <SegmentedControl options={filters} value={filter} onChange={setFilter} />
      </View>}
      ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
      ListEmptyComponent={<EmptyState loading={loading} icon={<Archive size={26} color={COLORS.civicBlue} />}
        title={loading ? 'Loading elections…' : error ? 'Couldn’t load elections' : search ? 'No matching elections' : `No ${filter === 'active' ? 'open' : filter} elections`}
        message={error || (search ? 'Try another name or clear your search.' : 'Pull down to refresh, or check another tab.')}
        action={error ? 'Try again' : undefined} onAction={() => void refresh()} />}
      renderItem={({ item }) => <ElectionCard election={item} onPress={() => navigation.navigate('ElectionDetails', { electionId: item.id })} />} />
    <MobileBottomNav role={navRole} currentScreen="ElectionsList" onNavigate={screen => navigation.navigate(screen)} />
  </View>;
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  content: { width: '100%', maxWidth: 680, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 20 },
  header: { gap: 16, marginBottom: 24 },
});
