import { goBack } from '../../navigation/helpers';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { Wrench } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { API_URL } from '../../config/api';
import { dashboardRoute } from '../../navigation/helpers';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { DetailRow, Notice } from '../../components/ui/Details';
import { formatDate } from '../../utils/format';
import { COLORS } from '../../theme';

export function SystemMaintenanceScreen() {
  const navigation = useNavigation<any>();
  const { user, role } = useAuth();
  const query = useQuery({ queryKey: ['public-service-health'], enabled: false, retry: false, queryFn: async () => {
    const response = await fetch(API_URL.replace(/\/api\/?$/, '') + '/health');
    if (!response.ok) throw new Error('The service isn’t responding yet. Please try again later.');
    return true;
  } });
  return <Screen title="A little maintenance." subtitle="Please check back in a moment." onBack={navigation.canGoBack() ? () => goBack(navigation) : undefined}>
    <StatusHero icon={<Wrench size={38} color={COLORS.civicBlue} />} title="We’ll be ready when the service is." message="Some features may be temporarily unavailable. You can check whether the service is responding below." />
    <Card><DetailRow label="Service response" value={query.isSuccess ? 'Reachable' : query.isError ? 'Unavailable' : 'Not checked'} />
      <DetailRow label="Last checked" value={query.dataUpdatedAt ? formatDate(query.dataUpdatedAt) : 'Not yet'} /></Card>
    <Button loading={query.isFetching} onPress={() => void query.refetch()}>Check service</Button>
    <Button variant="secondary" onPress={() => navigation.navigate(user ? dashboardRoute(role) : 'Login')}>Return to VoteKinetic</Button>
    {!!query.error && <Notice tone="warning">{query.error.message}</Notice>}
  </Screen>;
}
