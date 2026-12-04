import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/organizations';
import { CollectionScreen } from '../../components/ui/CollectionScreen';
import { Screen } from '../../components/ui/Screen';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { TextField } from '../../components/ui/TextField';
import { FormSection, Notice } from '../../components/ui/Details';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { ScopePicker } from '../../components/ScopePicker';
import { humanize } from '../../utils/format';
import { TYPE } from '../../theme';

export function OrganizationMembersScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const [id, setId] = useState(params?.organizationId || params?.orgId);
  const [inviting, setInviting] = useState(false);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('VOTER');
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const query = useQuery({ queryKey: ['members', id, user?.uid], queryFn: () => organizationApi.listMembers(user!, id), enabled: !!user && !!id });
  const changeMember = async (memberId?: string) => {
    setBusy(true); setError('');
    try {
      if (memberId) await organizationApi.removeMember(user!, id, memberId);
      else { await organizationApi.addMember(user!, id, { email: email.trim(), roleName: role }); setInviting(false); setEmail(''); }
      await query.refetch();
    } catch (err: any) { setError(err.message || 'Couldn’t update membership.'); } finally { setBusy(false); }
  };
  if (!id) return <Screen title="Organization members" onBack={() => goBack(navigation)}><ScopePicker kind="organization" onSelect={setId} /></Screen>;
  const members = (query.data?.members || []).filter(member => ((member.user?.displayName || '') + ' ' + (member.user?.email || '')).toLowerCase().includes(search.toLowerCase()));
  return <CollectionScreen title="The people in your workspace." subtitle="Manage membership and voter access." onBack={() => goBack(navigation)}
    data={members} loading={query.isLoading} error={query.error?.message} refreshing={query.isRefetching} onRefresh={() => void query.refetch()} keyExtractor={member => member.id}
    emptyTitle={search ? 'No matching members' : 'No members yet'} emptyMessage="Add an existing VoteKinetic account to this organization."
    renderItem={member => <Card title={member.user?.displayName || member.user?.email || 'Member'}>
      <Text selectable style={TYPE.secondary}>{member.user?.email}</Text><Text style={[TYPE.caption, { marginTop: 8 }]}>{humanize(member.role?.name)}</Text>
      <ConfirmAction variant="ghost" size="sm" disabled={busy} title="Remove this member?" message="They will lose their membership and role in this organization."
        confirmLabel="Remove member" onConfirm={() => void changeMember(member.id)}>Remove member</ConfirmAction>
    </Card>}>
    <TextField value={search} onChangeText={setSearch} placeholder="Search members" accessibilityLabel="Search members" />
    <Button variant="secondary" onPress={() => setInviting(!inviting)}>{inviting ? 'Close member form' : 'Add member'}</Button>
    {inviting && <FormSection title="Add an existing account">
      <TextField label="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" helperText="This person must already have a VoteKinetic account." />
      <SegmentedControl value={role} onChange={setRole} options={[{ value: 'VOTER', label: 'Voter' }, { value: 'OBSERVER', label: 'Observer' }, { value: 'ORG_ADMIN', label: 'Admin' }]} />
      <Button loading={busy} disabled={!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)} onPress={() => void changeMember()}>Add member</Button>
    </FormSection>}
    {!!error && <Notice tone="error">{error}</Notice>}
  </CollectionScreen>;
}
