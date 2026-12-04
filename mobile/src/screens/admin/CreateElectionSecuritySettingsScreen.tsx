import { goBack } from '../../navigation/helpers';
import { LockKeyhole, ShieldCheck, FileClock } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { ListRow } from '../../components/ui/ListRow';
import { Notice } from '../../components/ui/Details';
import { Button } from '../../components/ui/Button';
import { COLORS } from '../../theme';

export function CreateElectionSecuritySettingsScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  return <Screen title="Protected by default." subtitle="The essentials are built into every election." step={5} onBack={() => goBack(navigation)}
    footer={<Button size="lg" onPress={() => navigation.navigate('CreateElectionPreview', { electionData: { ...params?.electionData, security: { encryption: true, anonymity: true, audit: true } } })}>Review election</Button>}>
    <Card title="Election safeguards">
      <ListRow title="Encrypted ballots" subtitle="Selections are encrypted before submission." icon={<LockKeyhole size={20} color={COLORS.civicBlue} />} />
      <ListRow title="Voter access" subtitle="The voter list determines who can receive a voting token." icon={<ShieldCheck size={20} color={COLORS.civicBlue} />} />
      <ListRow title="Activity records" subtitle="Administrative actions are recorded for review." icon={<FileClock size={20} color={COLORS.civicBlue} />} last />
    </Card>
    <Notice>These safeguards are always enabled. There’s nothing extra to switch on.</Notice>
  </Screen>;
}
