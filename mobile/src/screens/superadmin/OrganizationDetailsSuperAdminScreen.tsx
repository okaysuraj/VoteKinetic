import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/organizations';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { ListRow } from '../../components/ui/ListRow';
import { Button } from '../../components/ui/Button';
import { DataState, StatGrid, DetailRow } from '../../components/ui/Details';
import { ScopePicker } from '../../components/ScopePicker';
import { TYPE } from '../../theme';
import { formatDate, humanize } from '../../utils/format';

export function OrganizationDetailsSuperAdminScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const [id, setId] = useState(params?.organizationId || params?.orgId);
  const query = useQuery({ queryKey: ['organization', id, user?.uid], queryFn: () => organizationApi.getById(user!, id), enabled: !!user && !!id });
  const org = query.data?.organization;
  return <Screen title={org?.name || 'Organization details'} subtitle="Membership, elections, and workspace settings." onBack={() => goBack(navigation)}>
    {!id ? <ScopePicker kind="organization" onSelect={setId} /> : <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
      <StatGrid items={[{ label: 'Members', value: org?._count?.users }, { label: 'Elections', value: org?._count?.elections }, { label: 'Votes recorded', value: query.data?.totalVotes }]} />
      <Card title="Workspace details"><DetailRow label="Domain" value={org?.domain || 'Not set'} /><DetailRow label="Time zone" value={org?.timezone} /><DetailRow label="Created" value={formatDate(org?.createdAt, false)} /></Card>
      <Card title="Recent elections">{org?.elections?.length ? org.elections.map((election: any, index: number) => <ListRow key={election.id} title={election.title} subtitle={humanize(election.status)}
        onPress={() => navigation.navigate('EditElection', { electionId: election.id })} last={index === org.elections.length - 1} />) : <Text style={TYPE.secondary}>No elections yet. Create the first one when you’re ready.</Text>}</Card>
      <Button onPress={() => navigation.navigate('CreateElectionBasicInfo', { organizationId: id })}>Create an election</Button>
      <Button variant="secondary" onPress={() => navigation.navigate('OrganizationMembers', { organizationId: id })}>Manage members</Button>
      <Button variant="secondary" onPress={() => navigation.navigate('OrganizationSettings', { organizationId: id })}>Organization settings</Button>
    </DataState>}
  </Screen>;
}
