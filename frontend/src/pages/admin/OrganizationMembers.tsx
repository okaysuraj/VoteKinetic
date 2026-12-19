import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi, type OrganizationSummary } from '../../api/organizations';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, UserPlus, Search, Shield, Trash2, AlertCircle, CheckCircle2, X } from 'lucide-react';

const AVAILABLE_ROLES = ['ORG_ADMIN', 'ELECTION_ADMIN', 'OBSERVER', 'AUDITOR', 'VOTER'];

export const OrganizationMembers: React.FC = () => {
  const { orgId } = useParams<{ orgId: string }>();
  const { user } = useAuth();

  const [orgs, setOrgs] = useState<OrganizationSummary[]>([]);
  const [selectedOrgId, setSelectedOrgId] = useState(orgId || '');
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('ELECTION_ADMIN');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    const loadOrgs = async () => {
      if (!user) return;
      try {
        const res = await organizationApi.list(user);
        if (!active) return;
        const list = res.organizations || [];
        setOrgs(list);
        if (orgId) {
          setSelectedOrgId(orgId);
        } else if (list.length > 0) {
          setSelectedOrgId(list[0].id);
        } else {
          setLoading(false);
        }
      } catch (err: any) {
        if (active) {
          setError(err?.message || 'Failed to load organizations.');
          setLoading(false);
        }
      }
    };
    loadOrgs();
    return () => {
      active = false;
    };
  }, [user, orgId]);

  const loadMembers = async (targetOrgId: string) => {
    if (!user || !targetOrgId) return;
    setLoading(true);
    setError('');
    try {
      const res = await organizationApi.listMembers(user, targetOrgId);
      setMembers(res.members || []);
    } catch (err: any) {
      setError(err?.message || 'Failed to load members.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedOrgId) {
      loadMembers(selectedOrgId);
    }
  }, [user, selectedOrgId]);

  const filtered = members.filter((m) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    const name = m.user?.displayName || '';
    const email = m.user?.email || '';
    const role = m.role?.name || '';
    return name.toLowerCase().includes(q) || email.toLowerCase().includes(q) || role.toLowerCase().includes(q);
  });

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedOrgId || !inviteEmail.trim()) return;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await organizationApi.addMember(user, selectedOrgId, {
        email: inviteEmail.trim(),
        roleName: inviteRole,
      });
      setInviteEmail('');
      setShowInviteModal(false);
      setNotice('Member role assigned successfully.');
      await loadMembers(selectedOrgId);
    } catch (err: any) {
      setError(err?.message || 'Failed to add member.');
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateRole = async (memberId: string, roleName: string) => {
    if (!user || !selectedOrgId) return;
    setError('');
    setNotice('');
    try {
      await organizationApi.updateMember(user, selectedOrgId, memberId, { roleName });
      setMembers((prev) => prev.map((m) => (m.id === memberId ? { ...m, role: { ...m.role, name: roleName } } : m)));
      setNotice('Member role updated.');
    } catch (err: any) {
      setError(err?.message || 'Failed to update member role.');
    }
  };

  const handleRemove = async (memberId: string) => {
    if (!user || !selectedOrgId) return;
    setError('');
    setNotice('');
    try {
      await organizationApi.removeMember(user, selectedOrgId, memberId);
      setMembers((prev) => prev.filter((m) => m.id !== memberId));
      setNotice('Member removed from organization.');
    } catch (err: any) {
      setError(err?.message || 'Failed to remove member.');
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3">
          <Link
            to={selectedOrgId ? `/admin/organizations/${selectedOrgId}/overview` : '/admin/dashboard'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Workspace Overview</span>
          </Link>
          <BrutalistButton
            variant="primary"
            size="sm"
            disabled={!selectedOrgId}
            onClick={() => setShowInviteModal(true)}
            icon={<UserPlus size={13} />}
          >
            ADD MEMBER
          </BrutalistButton>
        </div>

        {!orgId && orgs.length > 1 && (
          <div className="bg-paper border-2 border-ink p-3 flex flex-col sm:flex-row sm:items-center gap-2">
            <label className="font-mono text-xs font-bold uppercase text-ink shrink-0">Organization:</label>
            <select
              value={selectedOrgId}
              onChange={(e) => setSelectedOrgId(e.target.value)}
              className="w-full sm:max-w-md bg-canvas border-2 border-ink p-2 font-mono text-xs font-bold text-ink focus:outline-none"
            >
              {orgs.map((o) => (
                <option key={o.id} value={o.id}>{o.name}</option>
              ))}
            </select>
          </div>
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

        <div className="bg-paper border-2 border-ink p-3 flex items-center gap-3">
          <Search size={16} className="text-ink-secondary flex-shrink-0" />
          <input
            type="text"
            placeholder="Search personnel by name, email, or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full font-mono text-xs bg-transparent text-ink placeholder:text-ink-muted focus:outline-none"
          />
        </div>

        <CivicCard
          headerPrefix="// ACCREDITED ROSTER"
          title={`ORGANIZATION PERSONNEL (${filtered.length})`}
          shadow="lg"
        >
          {loading ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading organization members...</div>
          ) : filtered.length === 0 ? (
            <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
              No members found for this organization.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-left">
                    <th className="p-3 font-bold uppercase">Member</th>
                    <th className="p-3 font-bold uppercase">Email</th>
                    <th className="p-3 font-bold uppercase">Role</th>
                    <th className="p-3 font-bold uppercase text-center">Status</th>
                    <th className="p-3 font-bold uppercase text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y border-b-2 border-ink">
                  {filtered.map((m) => (
                    <tr key={m.id} className="hover:bg-bone transition-colors">
                      <td className="p-3 font-bold text-ink">{m.user?.displayName || m.user?.email?.split('@')[0] || 'User'}</td>
                      <td className="p-3 text-ink-secondary">{m.user?.email || 'N/A'}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-1.5">
                          <Shield size={13} className="text-ink shrink-0" />
                          <select
                            value={m.role?.name || 'VOTER'}
                            onChange={(e) => handleUpdateRole(m.id, e.target.value)}
                            className="bg-canvas border border-ink px-2 py-1 font-mono text-xs font-bold text-ink focus:outline-none"
                          >
                            {AVAILABLE_ROLES.map((r) => (
                              <option key={r} value={r}>{r}</option>
                            ))}
                          </select>
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        <StatusStamp
                          status={m.user?.isActive === false ? 'closed' : 'active'}
                          label={m.user?.isActive === false ? 'INACTIVE' : 'ACTIVE'}
                          size="sm"
                        />
                      </td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleRemove(m.id)}
                          className="px-2.5 py-1 border-2 border-red-700 bg-red-50 text-red-700 hover:bg-red-600 hover:text-paper font-mono text-[11px] font-bold inline-flex items-center gap-1"
                        >
                          <Trash2 size={12} />
                          REMOVE
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CivicCard>

        {showInviteModal && (
          <div className="fixed inset-0 bg-ink/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-paper border-4 border-ink max-w-md w-full p-6 shadow-brutal-lg space-y-4">
              <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                <div className="flex items-center gap-2">
                  <UserPlus size={18} className="text-ink" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    ADD ORGANIZATION MEMBER
                  </span>
                </div>
                <button onClick={() => setShowInviteModal(false)} className="text-ink hover:text-red-600">
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleAddMember} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-xs font-bold text-ink uppercase">
                    Registered User Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="user@organization.org"
                    className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-xs font-bold text-ink uppercase">
                    Assigned Role *
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                  >
                    {AVAILABLE_ROLES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <BrutalistButton
                    type="button"
                    variant="outline"
                    fullWidth
                    onClick={() => setShowInviteModal(false)}
                    disabled={busy}
                  >
                    CANCEL
                  </BrutalistButton>
                  <BrutalistButton
                    type="submit"
                    variant="primary"
                    fullWidth
                    disabled={busy}
                    icon={<UserPlus size={15} />}
                  >
                    {busy ? 'ADDING...' : 'ADD MEMBER'}
                  </BrutalistButton>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
