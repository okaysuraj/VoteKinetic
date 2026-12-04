import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/organizations';
import { Screen } from '../../components/ui/Screen';
import { FormSection, ChoiceRow, DataState } from '../../components/ui/Details';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';

export function CreateElectionBasicInfoScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const [title, setTitle] = useState(params?.electionData?.title || '');
  const [description, setDescription] = useState(params?.electionData?.description || '');
  const [organizationId, setOrganizationId] = useState(params?.organizationId || params?.electionData?.organizationId || '');
  const organizations = useQuery({ queryKey: ['organizations', user?.uid], queryFn: () => organizationApi.list(user!), enabled: !!user });
  return <Screen title="A new decision." subtitle="Give your election a name people will recognize." step={1} onBack={() => goBack(navigation)}
    footer={<Button size="lg" disabled={title.trim().length < 3 || !organizationId} onPress={() => navigation.navigate('CreateElectionSchedule', { electionData: { title: title.trim(), description: description.trim(), organizationId } })}>Continue to schedule</Button>}>
    <FormSection title="Election details">
      <TextField label="Election name" value={title} onChangeText={setTitle} placeholder="Board of directors election" maxLength={200}
        error={title.length > 0 && title.trim().length < 3 ? 'Use at least 3 characters.' : undefined} />
      <TextField label="Description" value={description} onChangeText={setDescription} placeholder="What are voters deciding?" multiline style={{ minHeight: 112, textAlignVertical: 'top' }} />
    </FormSection>
    <DataState loading={organizations.isLoading} error={organizations.error?.message} onRetry={() => void organizations.refetch()}>
      {(organizations.data?.organizations || []).map(org => <ChoiceRow key={org.id} title={org.name} description={org.domain || 'Election organization'} selected={organizationId === org.id} onPress={() => setOrganizationId(org.id)} />)}
    </DataState>
  </Screen>;
}
