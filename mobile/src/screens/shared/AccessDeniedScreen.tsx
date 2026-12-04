import { goBack } from '../../navigation/helpers';
import { useNavigation } from '@react-navigation/native';
import { ShieldAlert } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { dashboardRoute } from '../../navigation/helpers';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Button } from '../../components/ui/Button';
import { Notice } from '../../components/ui/Details';
import { COLORS } from '../../theme';

export function AccessDeniedScreen() {
  const navigation = useNavigation<any>();
  const { role } = useAuth();
  return <Screen title="This page needs permission." onBack={navigation.canGoBack() ? () => goBack(navigation) : undefined}>
    <StatusHero tone="warning" icon={<ShieldAlert size={38} color={COLORS.civicAmber} />} title="Your account can’t open this page." message="The action or workspace requires a different role. Contact your organization administrator if you need access." />
    <Button size="lg" onPress={() => navigation.navigate(dashboardRoute(role))}>Back to your overview</Button>
    <Notice>Your account’s other available pages are still accessible from your overview.</Notice>
  </Screen>;
}
