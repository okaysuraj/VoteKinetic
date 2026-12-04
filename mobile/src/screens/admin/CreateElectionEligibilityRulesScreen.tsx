import { goBack } from '../../navigation/helpers';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Screen } from '../../components/ui/Screen';
import { ChoiceRow, Notice } from '../../components/ui/Details';
import { Button } from '../../components/ui/Button';

export function CreateElectionEligibilityRulesScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  return <Screen title="Invite the right people." subtitle="Only people on your voter list can take part." step={4} onBack={() => goBack(navigation)}
    footer={<Button size="lg" onPress={() => navigation.navigate('CreateElectionSecuritySettings', { electionData: { ...params?.electionData, eligibilityRule: 'INVITE_ONLY' } })}>Continue to security</Button>}>
    <ChoiceRow title="Invited voters" description="Add individual voters or import a list after creating the election." selected onPress={() => {}} />
    <Notice title="You control the list">Creating an election doesn’t automatically give everyone in your organization access. Review your voter list before opening the polls.</Notice>
  </Screen>;
}
