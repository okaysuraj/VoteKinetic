import { goBack } from '../../navigation/helpers';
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
import { COLORS } from '../../theme';

export function OrganizationSelectionScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const query = useQuery({ queryKey: ['organizations', user?.uid], queryFn: () => organizationApi.list(user!), enabled: !!user });
  const items = (query.data?.organizations || []).filter(org => org.name.toLowerCase().includes(search.toLowerCase()));
  return <CollectionScreen title="Your organizations" subtitle="Choose the workspace you’d like to manage." onBack={() => goBack(navigation)}
    data={items} loading={query.isLoading} error={query.error?.message} onRefresh={() => void query.refetch()} refreshing={query.isRefetching}
    keyExtractor={org => org.id} emptyTitle={search ? 'No matching organizations' : 'No organizations yet'} emptyMessage="Ask your organization administrator to add your account."
    renderItem={org => <Card><ListRow title={org.name} subtitle={org.domain || 'Organization workspace'} icon={<Building2 size={22} color={COLORS.civicBlue} />}
      onPress={() => navigation.navigate('OrganizationOverview', { organizationId: org.id })} last /></Card>}>
    <TextField value={search} onChangeText={setSearch} placeholder="Search organizations" accessibilityLabel="Search organizations" />
  </CollectionScreen>;
}
