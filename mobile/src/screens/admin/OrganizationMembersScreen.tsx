import { goBack } from '../../navigation/helpers';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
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
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { PressableSurface } from '../../components/ui/PressableSurface';
import { ScopePicker } from '../../components/ScopePicker';
import { BORDER, COLORS, FONTS, RADIUS, TYPE } from '../../theme';
import { humanize } from '../../utils/format';

const ROLE_OPTIONS = [
  { value: 'VOTER', label: 'Voter' },
  { value: 'OBSERVER', label: 'Observer' },
  { value: 'AUDITOR', label: 'Auditor' },
  { value: 'ELECTION_ADMIN', label: 'Election admin' },
  { value: 'ORG_ADMIN', label: 'Org admin' },
] as const;

function RoleChips({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (role: string) => void;
  disabled?: boolean;
}) {
  return (
    <View style={styles.chipWrap}>
      {ROLE_OPTIONS.map(opt => {
        const active = value === opt.value;
        return (
          <PressableSurface
            key={opt.value}
            disabled={disabled}
            pressOffset={1}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            onPress={() => onChange(opt.value)}
            style={[styles.chip, active && styles.chipActive]}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{opt.label}</Text>
          </PressableSurface>
        );
      })}
    </View>
  );
}

export function OrganizationMembersScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { user } = useAuth();
  const [id, setId] = useState(params?.organizationId || params?.orgId);
  const [inviting, setInviting] = useState(false);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('VOTER');
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [editRole, setEditRole] = useState('VOTER');
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const query = useQuery({
    queryKey: ['members', id, user?.uid],
    queryFn: () => organizationApi.listMembers(user!, id),
    enabled: !!user && !!id,
  });

  const addOrRemove = async (memberId?: string) => {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      if (memberId) {
        await organizationApi.removeMember(user!, id, memberId);
        setMessage('Member removed.');
      } else {
        await organizationApi.addMember(user!, id, { email: email.trim(), roleName: role });
        setInviting(false);
        setEmail('');
        setMessage('Member added.');
      }
      await query.refetch();
    } catch (err: any) {
      setError(err.message || 'Couldn’t update membership.');
    } finally {
      setBusy(false);
    }
  };

  const updateMemberRole = async (memberId: string) => {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await organizationApi.updateMember(user!, id, memberId, { roleName: editRole });
      setEditingMemberId(null);
      setMessage('Member role updated.');
      await query.refetch();
    } catch (err: any) {
      setError(err.message || 'Couldn’t update member role.');
    } finally {
      setBusy(false);
    }
  };

  if (!id) {
    return (
      <Screen title="Organization members" onBack={() => goBack(navigation)}>
        <ScopePicker kind="organization" onSelect={setId} />
      </Screen>
    );
  }

  const members = (query.data?.members || []).filter(member =>
    ((member.user?.displayName || '') + ' ' + (member.user?.email || ''))
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <CollectionScreen
      title="The people in your workspace."
      subtitle="Manage membership and role assignments."
      onBack={() => goBack(navigation)}
      data={members}
      loading={query.isLoading}
      error={query.error?.message}
      refreshing={query.isRefetching}
      onRefresh={() => void query.refetch()}
      keyExtractor={member => member.id}
      emptyTitle={search ? 'No matching members' : 'No members yet'}
      emptyMessage="Add an existing VoteKinetic account to this organization."
      renderItem={member => {
        const isEditing = editingMemberId === member.id;
        return (
          <Card title={member.user?.displayName || member.user?.email || 'Member'}>
            <Text selectable style={TYPE.secondary}>
              {member.user?.email}
            </Text>
            <Text style={[TYPE.label, { marginTop: 8, color: COLORS.civicBlue }]}>
              {humanize(member.role?.name)}
            </Text>

            {isEditing ? (
              <View style={{ marginTop: 14, gap: 12 }}>
                <RoleChips value={editRole} onChange={setEditRole} disabled={busy} />
                <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
                  <Button
                    size="sm"
                    variant="civic"
                    loading={busy}
                    disabled={busy}
                    onPress={() => void updateMemberRole(member.id)}
                  >
                    Save role
                  </Button>
                  <Button size="sm" variant="secondary" disabled={busy} onPress={() => setEditingMemberId(null)}>
                    Cancel
                  </Button>
                </View>
              </View>
            ) : (
              <View style={{ marginTop: 14, flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={busy}
                  onPress={() => {
                    setEditingMemberId(member.id);
                    setEditRole(member.role?.name || 'VOTER');
                  }}
                >
                  Change role
                </Button>
                <ConfirmAction
                  variant="outline"
                  size="sm"
                  disabled={busy}
                  title="Remove this member?"
                  message="They will lose their membership and role in this organization."
                  confirmLabel="Remove member"
                  onConfirm={() => void addOrRemove(member.id)}
                >
                  Remove member
                </ConfirmAction>
              </View>
            )}
          </Card>
        );
      }}
    >
      <TextField value={search} onChangeText={setSearch} placeholder="Search members" accessibilityLabel="Search members" />
      <Button variant="secondary" onPress={() => setInviting(!inviting)}>
        {inviting ? 'Close member form' : 'Add member'}
      </Button>
      {inviting && (
        <FormSection title="Add an existing account">
          <TextField
            label="Email address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            helperText="This person must already have a VoteKinetic account."
          />
          <View style={{ gap: 8 }}>
            <Text style={TYPE.label}>Role</Text>
            <RoleChips value={role} onChange={setRole} disabled={busy} />
          </View>
          <Button
            loading={busy}
            disabled={!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}
            onPress={() => void addOrRemove()}
          >
            Add member
          </Button>
        </FormSection>
      )}
      {!!error && <Notice tone="error">{error}</Notice>}
      {!!message && <Notice tone="success">{message}</Notice>}
    </CollectionScreen>
  );
}

const styles = StyleSheet.create({
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: COLORS.paper,
    borderWidth: BORDER.thin,
    borderColor: COLORS.wire,
    borderRadius: RADIUS.small,
  },
  chipActive: {
    backgroundColor: COLORS.ink,
    borderColor: COLORS.ink,
  },
  chipText: {
    ...FONTS.monoBold,
    fontSize: 10,
    lineHeight: 14,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: COLORS.ink,
  },
  chipTextActive: {
    color: COLORS.paper,
  },
});
