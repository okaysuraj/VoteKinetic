import { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { ChevronDown, ChevronUp, UserPlus } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { CollectionScreen } from '../../components/ui/CollectionScreen';
import { Card } from '../../components/ui/Card';
import { TextField } from '../../components/ui/TextField';
import { Button } from '../../components/ui/Button';
import { ConfirmAction } from '../../components/ui/ConfirmAction';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { ChoiceRow, Notice } from '../../components/ui/Details';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { COLORS, TYPE, navigationRole } from '../../theme';
import { formatDate, humanize } from '../../utils/format';

const ASSIGNABLE_ROLES = [
  'VOTER',
  'OBSERVER',
  'AUDITOR',
  'ELECTION_ADMIN',
  'ORG_ADMIN',
  'SUPER_ADMIN',
] as const;

export function VoterRegistryScreen() {
  const navigation = useNavigation<any>();
  const { user, role } = useAuth();
  const isSuperAdmin = role === 'SUPER_ADMIN';
  const query = useQuery({ queryKey: ['registry', user?.uid], queryFn: () => adminApi.getUsers(user!), enabled: !!user });
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Create user collapsible form (SUPER_ADMIN only)
  const [createOpen, setCreateOpen] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState<(typeof ASSIGNABLE_ROLES)[number]>('VOTER');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');
  const [createMessage, setCreateMessage] = useState('');

  const handleCreateUser = async () => {
    if (!user || creating) return;
    const email = newEmail.trim().toLowerCase();
    const displayName = newDisplayName.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setCreateError('Enter a valid email address.');
      return;
    }
    if (!displayName) {
      setCreateError('Enter a display name.');
      return;
    }
    if (newPassword.length < 6) {
      setCreateError('Password must be at least 6 characters.');
      return;
    }
    setCreating(true);
    setCreateError('');
    setCreateMessage('');
    try {
      await adminApi.addUser(user, {
        email,
        displayName,
        password: newPassword,
        role: newRole,
      });
      await query.refetch();
      setCreateMessage(`Created ${displayName} (${email}) with role ${humanize(newRole)}.`);
      setNewEmail('');
      setNewDisplayName('');
      setNewPassword('');
      setNewRole('VOTER');
    } catch (err: any) {
      setCreateError(err?.message || 'Couldn’t create this user.');
    } finally {
      setCreating(false);
    }
  };

  const block = async (id: string) => {
    setBusy(id);
    setError('');
    setMessage('');
    try {
      await adminApi.blockVoter(user!, id, 'Administrative suspension');
      await query.refetch();
      setMessage('Account suspended.');
    } catch (err: any) {
      setError(err.message || 'Couldn’t suspend this account.');
    } finally {
      setBusy('');
    }
  };

  const unblock = async (id: string) => {
    setBusy(id);
    setError('');
    setMessage('');
    try {
      await adminApi.unblockVoter(user!, id);
      await query.refetch();
      setMessage('Account reactivated.');
    } catch (err: any) {
      setError(err.message || 'Couldn’t reactivate this account.');
    } finally {
      setBusy('');
    }
  };

  const items = (query.data || []).filter((voter: any) =>
    ((voter.displayName || '') + ' ' + voter.email).toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <CollectionScreen
      title="Voter registry"
      subtitle="The people eligible to take part in your elections."
      data={items}
      loading={query.isLoading}
      error={query.error?.message}
      keyExtractor={(voter: any) => voter.id}
      onRefresh={() => void query.refetch()}
      refreshing={query.isRefetching}
      emptyTitle={search ? 'No matching voters' : 'No voters yet'}
      emptyMessage="Add voters to an election to get started."
      bottom={<MobileBottomNav role={navigationRole(role)} currentScreen="VoterRegistry" onNavigate={screen => navigation.navigate(screen)} />}
      renderItem={(voter: any) => (
        <Card title={voter.displayName || voter.email?.split('@')[0] || 'Voter'}>
          <Text selectable style={TYPE.secondary}>
            {voter.email}
          </Text>
          <View style={{ marginTop: 10 }}>
            <StatusBadge
              status={voter.isActive === false ? 'danger' : 'active'}
              label={voter.isActive === false ? 'Suspended' : 'Active'}
            />
          </View>
          <Text style={[TYPE.caption, { marginTop: 10 }]}>Joined {formatDate(voter.createdAt, false)}</Text>
          <View style={{ marginTop: 12 }}>
            {voter.isActive === false ? (
              <Button
                variant="secondary"
                size="sm"
                loading={busy === voter.id}
                disabled={!!busy}
                onPress={() => void unblock(voter.id)}
              >
                Reactivate / Unblock
              </Button>
            ) : (
              <ConfirmAction
                variant="outline"
                size="sm"
                disabled={!!busy}
                title="Suspend this account?"
                message="This person will lose access to voting. Review the account before continuing."
                confirmLabel="Suspend account"
                onConfirm={() => void block(voter.id)}
              >
                Suspend account
              </ConfirmAction>
            )}
          </View>
        </Card>
      )}
    >
      <TextField value={search} onChangeText={setSearch} placeholder="Search by name or email" accessibilityLabel="Search voters" />
      <Button variant="secondary" onPress={() => navigation.navigate('VoterImport')}>
        Add or import voters
      </Button>
      {isSuperAdmin && (
        <Card title="Create user">
          <Button
            variant="secondary"
            iconLeft={<UserPlus size={17} color={COLORS.ink} />}
            iconRight={
              createOpen ? <ChevronUp size={17} color={COLORS.ink} /> : <ChevronDown size={17} color={COLORS.ink} />
            }
            onPress={() => {
              setCreateOpen(open => !open);
              setCreateError('');
            }}
          >
            {createOpen ? 'Hide user form' : 'Create new user account'}
          </Button>
          {createOpen && (
            <View style={{ gap: 14, marginTop: 16 }}>
              <TextField
                label="Display name"
                placeholder="Jane Doe"
                value={newDisplayName}
                onChangeText={setNewDisplayName}
              />
              <TextField
                label="Email address"
                placeholder="jane@example.org"
                value={newEmail}
                onChangeText={setNewEmail}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
              />
              <TextField
                label="Temporary password"
                placeholder="At least 6 characters"
                value={newPassword}
                onChangeText={setNewPassword}
                autoCapitalize="none"
                autoCorrect={false}
                secureTextEntry
              />
              <View style={{ gap: 8 }}>
                <Text style={TYPE.label}>Assigned role</Text>
                <View accessibilityRole="radiogroup" style={{ gap: 8 }}>
                  {ASSIGNABLE_ROLES.map(r => (
                    <ChoiceRow
                      key={r}
                      title={humanize(r)}
                      selected={newRole === r}
                      onPress={() => setNewRole(r)}
                    />
                  ))}
                </View>
              </View>
              {!!createError && <Notice tone="error">{createError}</Notice>}
              {!!createMessage && <Notice tone="success">{createMessage}</Notice>}
              <Button
                variant="civic"
                size="lg"
                loading={creating}
                disabled={creating}
                onPress={() => void handleCreateUser()}
              >
                Create user
              </Button>
            </View>
          )}
        </Card>
      )}
      {!!error && <Notice tone="error">{error}</Notice>}
      {!!message && <Notice tone="success">{message}</Notice>}
    </CollectionScreen>
  );
}
