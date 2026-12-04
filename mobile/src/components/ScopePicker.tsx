import { useQuery } from '@tanstack/react-query';
import { Building2, Vote } from 'lucide-react-native';
import { useAuth } from '../context/AuthContext';
import { electionApi } from '../api/elections';
import { organizationApi } from '../api/organizations';
import { COLORS, navigationRole } from '../theme';
import { Card } from './ui/Card';
import { ListRow } from './ui/ListRow';
import { EmptyState } from './ui/EmptyState';
import { DataState } from './ui/Details';

export function ScopePicker({ kind, onSelect }: { kind: 'election' | 'organization'; onSelect: (id: string) => void }) {
  const { user, role } = useAuth();
  const query = useQuery({
    queryKey: ['scope-picker', kind, user?.uid, role], enabled: !!user,
    queryFn: async () => kind === 'organization' ? (await organizationApi.list(user!)).organizations
      : navigationRole(role) === 'admin' || role === 'SUPER_ADMIN' ? (await electionApi.listAll(user!)).elections : (await electionApi.listActive(user!)).elections,
  });
  const items = query.data || [];
  const Icon = kind === 'election' ? Vote : Building2;
  return <DataState loading={query.isLoading} error={query.error?.message} onRetry={() => void query.refetch()}>
    {items.length ? <Card title={`Choose an ${kind}`}>{items.map((item: any, index: number) => <ListRow key={item.id}
      title={item.title || item.name} subtitle={item.description || item.domain} icon={<Icon size={20} color={COLORS.civicBlue} />}
      onPress={() => onSelect(item.id)} last={index === items.length - 1} />)}</Card>
      : <EmptyState title={`No ${kind}s available`} message="Your organization will appear here when you have access." />}
  </DataState>;
}
