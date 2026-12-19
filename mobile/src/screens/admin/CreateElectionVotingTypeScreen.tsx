import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Screen } from '../../components/ui/Screen';
import { ChoiceRow } from '../../components/ui/Details';
import { Button } from '../../components/ui/Button';

export function CreateElectionVotingTypeScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const [type, setType] = useState('SINGLE_CHOICE');
  return <Screen title="How will people choose?" subtitle="Pick the voting method that fits this decision." step={3} onBack={() => goBack(navigation)}
    footer={<Button size="lg" onPress={() => navigation.navigate('CreateElectionEligibilityRules', { electionData: { ...params?.electionData, type } })}>Continue to voter access</Button>}>
    <View accessibilityRole="radiogroup" style={{ gap: 16 }}>
      <ChoiceRow title="Single choice" description="Each voter selects one candidate. The candidate with the most votes wins." selected={type === 'SINGLE_CHOICE'} onPress={() => setType('SINGLE_CHOICE')} />
      <ChoiceRow title="Multi-choice" description="Voters can select one or more candidates on the same ballot." selected={type === 'MULTI_CHOICE'} onPress={() => setType('MULTI_CHOICE')} />
      <ChoiceRow title="Ranked choice" description="Voters put candidates in order of preference. Rankings are used to find the winner." selected={type === 'RANKED'} onPress={() => setType('RANKED')} />
    </View>
  </Screen>;
}
