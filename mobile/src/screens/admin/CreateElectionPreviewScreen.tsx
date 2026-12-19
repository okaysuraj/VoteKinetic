import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { DetailRow, Notice } from '../../components/ui/Details';
import { Button } from '../../components/ui/Button';
import { TYPE } from '../../theme';
import { formatDate } from '../../utils/format';

export function CreateElectionPreviewScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const draft = params?.electionData;
  const { user } = useAuth();
  const client = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const create = async () => {
    if (!user || !draft?.title || !draft?.organizationId || saving) return;
    setSaving(true); setError('');
    try {
      const result = await electionApi.create(user, { title: draft.title, description: draft.description, organizationId: draft.organizationId, type: draft.type, startDate: draft.startDate, endDate: draft.endDate, candidates: draft.candidates || [] });
      void client.invalidateQueries({ queryKey: ['elections'] });
      void client.invalidateQueries({ queryKey: ['admin-dashboard'] });
      if (result.election?.id) navigation.replace('CandidateList', { electionId: result.election.id });
      else navigation.navigate('ElectionAdminDashboard');
    } catch (err: any) { setError(err.message || 'Couldn’t create this election. Please try again.'); }
    finally { setSaving(false); }
  };
  return <Screen title="Ready for your next decision." subtitle="Check the details before creating your election." step={6} onBack={saving ? undefined : () => goBack(navigation)}
    footer={<Button size="lg" loading={saving} disabled={!draft?.title || !draft?.organizationId} onPress={create}>Create election</Button>}>
    {draft?.title ? <>
      <Card title={draft.title}>{draft.description && <Text style={[TYPE.secondary, { marginBottom: 12 }]}>{draft.description}</Text>}
        <DetailRow label="Opens" value={formatDate(draft.startDate)} /><DetailRow label="Closes" value={formatDate(draft.endDate)} />
        <DetailRow label="Method" value={draft.type === 'RANKED' ? 'Ranked choice' : draft.type === 'MULTI_CHOICE' ? 'Multi-choice' : 'Single choice'} /><DetailRow label="Voter access" value="Invited voters" />
      </Card>
      <Notice title="Next: build your ballot">Your election starts as a draft. Add candidates and voters before opening it for voting.</Notice>
    </> : <Notice tone="warning">Your election details are missing. Go back and complete the earlier steps.</Notice>}
    {!!error && <Notice tone="error">{error}</Notice>}
  </Screen>;
}
