import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Users, Upload, UserPlus, Search, Loader2, ShieldBan, ShieldCheck, AlertCircle, CheckCircle2, X } from 'lucide-react';

const USER_ROLES = [
  'VOTER',
  'OBSERVER',
  'AUDITOR',
  'ELECTION_ADMIN',
  'ORG_ADMIN',
  'SUPER_ADMIN',
] as const;

type UserRoleOption = (typeof USER_ROLES)[number];

export const VoterRegistry: React.FC = () => {
  const { user, role } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [voters, setVoters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [blockingId, setBlockingId] = useState<string | null>(null);
  const [blockReason, setBlockReason] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Super Admin Create User panel state
  const [showCreatePanel, setShowCreatePanel] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState<UserRoleOption>('VOTER');
  const [creatingUser, setCreatingUser] = useState(false);
  const [createError, setCreateError] = useState('');

  const fetchVoters = async () => {
    if (!user) return;
    try {
      setLoading(true);
      setError('');
      const data = await adminApi.getUsers(user);
      const mapped = (data || []).map((u: any) => ({
        id: u.id,
        name: u.displayName || u.email.split('@')[0],
        email: u.email,
        registrationDate: u.createdAt ? new Date(u.createdAt).toISOString().split('T')[0] : 'N/A',
        isActive: u.isActive !== false,
        keyHash: u.firebaseUid ? `0x${u.firebaseUid.substring(0, 4)}...${u.firebaseUid.substring(u.firebaseUid.length - 4)}` : 'N/A',
        roles: u.roles?.map((r: any) => r.role?.name).join(', ') || 'VOTER',
      }));
      setVoters(mapped);
    } catch (err: any) {
      setError(err?.message || 'Failed to load voters.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVoters();
  }, [user]);

  const handleConfirmBlock = async (voterId: string) => {
    if (!user) return;
    setBusyId(voterId);
    setError('');
    setNotice('');
    try {
      await adminApi.blockVoter(user, voterId, blockReason.trim() || 'Administrative suspension');
      setVoters((prev) => prev.map((v) => (v.id === voterId ? { ...v, isActive: false } : v)));
      setBlockingId(null);
      setBlockReason('');
      setNotice('Voter account blocked.');
    } catch (err: any) {
      setError(err?.message || 'Failed to block voter.');
    } finally {
      setBusyId(null);
    }
  };

  const handleUnblock = async (voterId: string) => {
    if (!user) return;
    setBusyId(voterId);
    setError('');
    setNotice('');
    try {
      await adminApi.unblockVoter(user, voterId);
      setVoters((prev) => prev.map((v) => (v.id === voterId ? { ...v, isActive: true } : v)));
      setNotice('Voter account reactivated.');
    } catch (err: any) {
      setError(err?.message || 'Failed to unblock voter.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || role !== 'SUPER_ADMIN') return;

    const trimmedEmail = newEmail.trim();
    const trimmedName = newDisplayName.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setCreateError('Please enter a valid email address.');
      return;
    }
    if (newPassword.length < 6) {
      setCreateError('Password must be at least 6 characters.');
      return;
    }

    setCreatingUser(true);
    setCreateError('');
    setError('');
    setNotice('');
    try {
      await adminApi.addUser(user, {
        email: trimmedEmail,
        displayName: trimmedName || undefined,
        password: newPassword,
        role: newRole,
      });
      await fetchVoters();
      setNotice(`User ${trimmedEmail} created with role ${newRole}.`);
      setNewEmail('');
      setNewDisplayName('');
      setNewPassword('');
      setNewRole('VOTER');
      setShowCreatePanel(false);
    } catch (err: any) {
      setCreateError(err?.error || err?.message || 'Failed to create user.');
    } finally {
      setCreatingUser(false);
    }
  };

  const filteredVoters = voters.filter((v) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      v.name.toLowerCase().includes(q) ||
      v.id.toLowerCase().includes(q) ||
      v.email.toLowerCase().includes(q) ||
      v.roles.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/admin/dashboard" className="hover:text-ink hover:underline">
            ADMIN CONSOLE
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            VOTER ROSTER DIRECTORY
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status="live" label="ROSTER AUDITED" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // LIVE USER REGISTRY
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                VOTER ACCREDITATION REGISTRY
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1 max-w-xl leading-relaxed">
                Manage voter eligibility status, suspend accounts, or reactivate verified electors.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {role === 'SUPER_ADMIN' && (
                <BrutalistButton
                  variant={showCreatePanel ? 'secondary' : 'primary'}
                  size="md"
                  iconLeft={showCreatePanel ? <X size={16} /> : <UserPlus size={16} />}
                  onClick={() => {
                    setShowCreatePanel((prev) => !prev);
                    setCreateError('');
                  }}
                >
                  {showCreatePanel ? 'CLOSE FORM' : 'CREATE USER'}
                </BrutalistButton>
              )}
              <Link to="/admin/voters/import">
                <BrutalistButton variant="secondary" size="md" iconLeft={<Upload size={16} />}>
                  IMPORT CSV
                </BrutalistButton>
              </Link>
              <Link to="/admin/voters/new">
                <BrutalistButton variant="civic" size="md" iconLeft={<UserPlus size={16} />}>
                  MANUAL ENROLL
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {role === 'SUPER_ADMIN' && showCreatePanel && (
          <CivicCard
            headerPrefix="// SUPER ADMIN PROVISIONING"
            title="CREATE PLATFORM USER"
            shadow="lg"
          >
            <form onSubmit={handleCreateUser} className="space-y-4">
              {createError && (
                <div className="bg-red-50 border-2 border-civic-red p-3 flex items-start gap-2 text-xs text-red-950">
                  <AlertCircle size={16} className="text-civic-red shrink-0 mt-0.5" />
                  <span className="font-mono font-bold">{createError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <BrutalistInput
                  id="new-user-email"
                  label="Email Address"
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="user@organization.org"
                />
                <BrutalistInput
                  id="new-user-display-name"
                  label="Display Name"
                  type="text"
                  badge="OPTIONAL"
                  value={newDisplayName}
                  onChange={(e) => setNewDisplayName(e.target.value)}
                  placeholder="Full name"
                />
                <BrutalistInput
                  id="new-user-password"
                  label="Temporary Password"
                  type="password"
                  required
                  minLength={6}
                  helperText="Minimum 6 characters required by identity provider."
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                />
                <div className="w-full flex flex-col gap-1.5 text-left">
                  <label
                    htmlFor="new-user-role"
                    className="font-mono text-[11px] md:text-xs uppercase tracking-wider text-ink font-bold flex items-center gap-1"
                  >
                    <span>Assigned Role</span>
                    <span className="text-civic-red font-bold">*</span>
                  </label>
                  <select
                    id="new-user-role"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as UserRoleOption)}
                    className="w-full h-11 md:h-12 px-3.5 bg-paper text-ink font-mono text-xs md:text-sm font-bold border-2 border-ink focus:outline-none focus:border-civic-blue"
                  >
                    {USER_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-2 pt-3 border-t border-wire-hairline">
                <BrutalistButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setShowCreatePanel(false);
                    setCreateError('');
                  }}
                >
                  CANCEL
                </BrutalistButton>
                <BrutalistButton
                  type="submit"
                  variant="primary"
                  size="sm"
                  isLoading={creatingUser}
                  iconLeft={<UserPlus size={14} />}
                >
                  {creatingUser ? 'PROVISIONING...' : 'CREATE USER'}
                </BrutalistButton>
              </div>
            </form>
          </CivicCard>
        )}

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{error}</span>
          </div>
        )}

        {notice && (
          <div className="bg-emerald-50 border-2 border-emerald-700 p-3 flex items-center gap-2 text-xs font-mono font-bold text-emerald-900">
            <CheckCircle2 size={16} />
            <span>{notice}</span>
          </div>
        )}

        <div className="bg-paper border-2 border-ink p-4 flex items-center gap-3">
          <Search size={18} className="text-ink-secondary shrink-0" />
          <input
            type="text"
            placeholder="Search by voter name, ID, email, or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full font-mono text-xs md:text-sm bg-transparent text-ink placeholder:text-ink-muted focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="font-mono text-xs text-ink-muted hover:text-ink font-bold"
            >
              [CLEAR]
            </button>
          )}
        </div>

        <CivicCard
          headerPrefix="// VOTER DIRECTORY"
          title={`ACCREDITED ELECTORS (${filteredVoters.length})`}
          shadow="lg"
        >
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3 font-mono text-xs text-ink-muted">
              <Loader2 size={24} className="animate-spin text-ink" />
              <span>RETRIEVING ACCREDITED VOTER ROSTER...</span>
            </div>
          ) : filteredVoters.length === 0 ? (
            <div className="py-12 text-center border-2 border-dashed border-wire-subtle p-6 bg-paper">
              <Users size={32} className="mx-auto text-ink-muted mb-2" />
              <p className="font-display font-bold uppercase text-ink">No Registered Electors Found</p>
              <p className="font-sans text-xs text-ink-secondary mt-1">
                {searchQuery ? 'No electors match the active search filter.' : 'No voters enrolled yet.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredVoters.map((voter) => (
                <div
                  key={voter.id}
                  className="p-4 border-2 border-wire-hairline hover:border-ink bg-canvas space-y-3 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-display font-bold text-base text-ink uppercase">
                          {voter.name}
                        </span>
                        <StatusStamp
                          status={voter.isActive ? 'verified' : 'closed'}
                          label={voter.isActive ? 'ACTIVE' : 'BLOCKED'}
                          size="sm"
                        />
                      </div>
                      <div className="font-mono text-xs text-ink-secondary flex flex-wrap gap-x-3 gap-y-1">
                        <span>EMAIL: {voter.email}</span>
                        <span>•</span>
                        <span>ROLE: <strong className="text-ink">{voter.roles}</strong></span>
                        <span>•</span>
                        <span>ID: <strong className="text-ink">{voter.id.slice(0, 8)}</strong></span>
                        <span>•</span>
                        <span>ENROLLED: {voter.registrationDate}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 flex-wrap">
                      <span className="font-mono text-[11px] text-ink-muted hidden md:inline">
                        KEY: {voter.keyHash}
                      </span>
                      {voter.isActive ? (
                        <button
                          type="button"
                          disabled={busyId === voter.id}
                          onClick={() => {
                            setBlockingId(blockingId === voter.id ? null : voter.id);
                            setBlockReason('');
                          }}
                          className="px-3 py-1.5 border-2 border-red-700 bg-red-50 text-red-700 hover:bg-red-600 hover:text-paper font-display font-bold text-xs uppercase flex items-center gap-1"
                        >
                          <ShieldBan size={13} />
                          BLOCK
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={busyId === voter.id}
                          onClick={() => handleUnblock(voter.id)}
                          className="px-3 py-1.5 border-2 border-emerald-700 bg-emerald-50 text-emerald-800 hover:bg-emerald-700 hover:text-paper disabled:opacity-50 font-display font-bold text-xs uppercase flex items-center gap-1"
                        >
                          <ShieldCheck size={13} />
                          {busyId === voter.id ? 'UPDATING...' : 'UNBLOCK'}
                        </button>
                      )}
                    </div>
                  </div>

                  {blockingId === voter.id && (
                    <div className="border-t border-ink/20 pt-3 flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                      <input
                        type="text"
                        placeholder="Reason for blocking voter..."
                        value={blockReason}
                        onChange={(e) => setBlockReason(e.target.value)}
                        className="flex-grow bg-paper border-2 border-ink px-3 py-1.5 font-mono text-xs text-ink focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={busyId === voter.id}
                        onClick={() => handleConfirmBlock(voter.id)}
                        className="px-3 py-1.5 bg-red-600 text-paper border-2 border-ink font-mono text-xs font-bold uppercase disabled:opacity-50"
                      >
                        {busyId === voter.id ? 'BLOCKING...' : 'CONFIRM BLOCK'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBlockingId(null)}
                        className="px-3 py-1.5 bg-paper text-ink border-2 border-ink font-mono text-xs font-bold uppercase"
                      >
                        CANCEL
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
