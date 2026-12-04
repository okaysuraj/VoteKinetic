import { goBack } from '../../navigation/helpers';
import { FileClock, Flag, ShieldCheck, CircleAlert } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { ListRow } from '../../components/ui/ListRow';
import { Notice } from '../../components/ui/Details';
import { COLORS } from '../../theme';

export function InstitutionalIntegritySystemScreen() {
  const navigation = useNavigation<any>();
  return <Screen title="Election integrity" subtitle="The tools you need to review your platform." onBack={() => goBack(navigation)}>
    <Card title="Review & oversight">
      <ListRow title="Administrative activity" subtitle="Inspect recorded changes and account actions" icon={<FileClock size={20} color={COLORS.civicBlue} />} onPress={() => navigation.navigate('AdminActionLogs')} />
      <ListRow title="Incident reports" subtitle="Review reported issues and resolutions" icon={<CircleAlert size={20} color={COLORS.civicBlue} />} onPress={() => navigation.navigate('AbuseDetection')} />
      <ListRow title="Feature controls" subtitle="Review configured platform flags" icon={<Flag size={20} color={COLORS.civicBlue} />} onPress={() => navigation.navigate('FeatureFlags')} />
      <ListRow title="System health" subtitle="Check service and database status" icon={<ShieldCheck size={20} color={COLORS.civicBlue} />} onPress={() => navigation.navigate('PlatformSystemHealth')} last />
    </Card>
    <Notice title="Keep the full picture">Activity records, incident review, and election results each tell part of the story. Review them together with your organization’s election procedures.</Notice>
  </Screen>;
}
