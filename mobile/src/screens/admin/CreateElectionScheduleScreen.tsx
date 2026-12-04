import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Screen } from '../../components/ui/Screen';
import { FormSection, Notice } from '../../components/ui/Details';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { parseLocalDateTime } from '../../utils/format';

export function CreateElectionScheduleScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const startDate = parseLocalDateTime(start);
  const endDate = parseLocalDateTime(end);
  const valid = !!startDate && !!endDate && endDate > startDate;
  return <Screen title="Make time to vote." subtitle="Set a clear opening and closing time." step={2} onBack={() => goBack(navigation)}
    footer={<Button size="lg" disabled={!valid} onPress={() => navigation.navigate('CreateElectionVotingType', { electionData: { ...params?.electionData, startDate: startDate!.toISOString(), endDate: endDate!.toISOString() } })}>Continue to voting method</Button>}>
    <FormSection title="Voting window">
      <TextField label="Opens" placeholder="YYYY-MM-DD HH:mm" value={start} onChangeText={setStart} autoCapitalize="none" autoCorrect={false}
        helperText={startDate ? startDate.toLocaleString() : 'For example: 2026-11-01 09:00'} error={start && !startDate ? 'Enter a valid date and time.' : undefined} />
      <TextField label="Closes" placeholder="YYYY-MM-DD HH:mm" value={end} onChangeText={setEnd} autoCapitalize="none" autoCorrect={false}
        helperText={endDate?.toLocaleString()} error={end && !endDate ? 'Enter a valid date and time.' : endDate && startDate && endDate <= startDate ? 'Closing time must be after opening time.' : undefined} />
    </FormSection>
    <Notice title="Your local time">Times use {Intl.DateTimeFormat().resolvedOptions().timeZone}. Voters will see the schedule in their own local time.</Notice>
  </Screen>;
}
