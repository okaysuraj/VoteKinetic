import { goBack } from '../../navigation/helpers';
import { useNavigation, useRoute } from '@react-navigation/native';
import { CheckCheck } from 'lucide-react-native';
import { Screen } from '../../components/ui/Screen';
import { StatusHero } from '../../components/ui/StatusHero';
import { Button } from '../../components/ui/Button';
import { Notice } from '../../components/ui/Details';
import { COLORS } from '../../theme';

export function AlreadyVotedScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  return <Screen title="You’ve already taken part." onBack={() => goBack(navigation)}>
    <StatusHero tone="success" icon={<CheckCheck size={38} color={COLORS.civicGreen} />} title="One person. One ballot." message="A vote has already been submitted for this account in this election. Another ballot cannot be cast." />
    <Notice>Keep the receipt from your original submission if you need to ask your election administrator about it.</Notice>
    {params?.electionId && <Button onPress={() => navigation.navigate('ElectionDetails', { electionId: params.electionId })}>View election</Button>}
    <Button variant="secondary" onPress={() => navigation.navigate('ElectionsList')}>Browse elections</Button>
  </Screen>;
}
