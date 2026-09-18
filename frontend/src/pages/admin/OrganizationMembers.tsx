import React, { useState } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, UserPlus, Search, Shield, KeyRound, Trash2, CheckCircle2, X } from 'lucide-react';

export const OrganizationMembers: React.FC = () => {
  const navigate = useNavigate();
  const { orgId } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Moderator');

  const [members, setMembers] = useState([
    {
      id: 1,
      name: 'Arjun Jayakrishnan',
      email: 'arjun.j@votekinetic.gov',
      role: 'Super Administrator',
      status: 'active' as const,
      keyHash: '0x88f2...390a'
    },
    {
      id: 2,
      name: 'Sarah Lindholm',
      email: 's.lindholm@it-ops.io',
      role: 'Key Ceremony Trustee',
      status: 'active' as const,
      keyHash: '0x1c4d...88b1'
    },
    {
      id: 3,
      name: 'Marcus Petrov',
      email: 'marcus.p@legal.agency',
      role: 'Judicial Auditor',
      status: 'active' as const,
      keyHash: '0x992b...fa32'
    },
    {
      id: 4,
      name: 'Elena Lopez',
      email: 'elena.l@reg-compliance.gov',
      role: 'Electoral Moderator',
      status: 'draft' as const,
      keyHash: 'Pending Keygen'
    }
  ]);

  const filtered = members.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;
    setMembers([
      ...members,
      {
        id: members.length + 1,
        name: inviteEmail.split('@')[0],
        email: inviteEmail,
        role: inviteRole,
        status: 'draft' as const,
        keyHash: 'Pending Keygen'
      }
    ]);
    setInviteEmail('');
    setShowInviteModal(false);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={orgId ? `/admin/organizations/${orgId}/overview` : '/admin/dashboard'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Workspace Overview</span>
          </Link>
          <div className="flex items-center gap-2">
            <BrutalistButton
              variant="primary"
              size="sm"
              onClick={() => setShowInviteModal(true)}
              icon={<UserPlus size={13} />}
            >
              PROVISION PERSONNEL
            </BrutalistButton>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-paper border-2 border-ink p-3 flex items-center gap-3">
          <Search size={16} className="text-ink-secondary flex-shrink-0" />
          <input
            type="text"
            placeholder="Search personnel by name, email, or role authority..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full font-mono text-xs bg-transparent text-ink placeholder:text-ink-muted focus:outline-none"
          />
        </div>

        {/* Members Card */}
        <CivicCard
          headerPrefix="// ACCREDITED ROSTER"
          title={`ORGANIZATION PERSONNEL (${filtered.length})`}
          shadow="lg"
        >
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-left">
                    <th className="p-3 font-bold uppercase">Personnel Name</th>
                    <th className="p-3 font-bold uppercase">Official Email</th>
                    <th className="p-3 font-bold uppercase">Assigned Authority</th>
                    <th className="p-3 font-bold uppercase">Public Key Hash</th>
                    <th className="p-3 font-bold uppercase text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y border-b-2 border-ink">
                  {filtered.map((m) => (
                    <tr key={m.id} className="hover:bg-bone transition-colors">
                      <td className="p-3 font-bold text-ink">{m.name}</td>
                      <td className="p-3 text-ink-secondary">{m.email}</td>
                      <td className="p-3 font-bold text-ink flex items-center gap-1.5">
                        <Shield size={13} className="text-ink flex-shrink-0" />
                        <span>{m.role}</span>
                      </td>
                      <td className="p-3 text-ink-secondary">{m.keyHash}</td>
                      <td className="p-3 text-center">
                        <StatusStamp
                          status={m.status}
                          label={m.status === 'active' ? 'ENCLAVE ACTIVE' : 'PENDING ACTIVATION'}
                          size="sm"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CivicCard>

        {/* Invite Modal */}
        {showInviteModal && (
          <div className="fixed inset-0 bg-ink/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-paper border-4 border-ink max-w-md w-full p-6 shadow-brutal-lg space-y-4 animate-in fade-in zoom-in duration-150">
              <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                <div className="flex items-center gap-2">
                  <UserPlus size={18} className="text-ink" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    PROVISION TRUSTEE OR PERSONNEL
                  </span>
                </div>
                <button onClick={() => setShowInviteModal(false)} className="text-ink hover:text-red-600">
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleInvite} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-xs font-bold text-ink uppercase">
                    Institutional Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="elector.officer@jurisdiction.gov"
                    className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-xs font-bold text-ink uppercase">
                    Authority Role Permission *
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                  >
                    <option value="Key Ceremony Trustee">Key Ceremony Trustee (Multi-Sig Shard Holder)</option>
                    <option value="Judicial Auditor">Judicial Auditor (Read-Only Merkle Verifier)</option>
                    <option value="Electoral Moderator">Electoral Moderator (Voter Roll Manager)</option>
                    <option value="Super Administrator">Super Administrator (Full Ledger Access)</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <BrutalistButton
                    type="button"
                    variant="outline"
                    fullWidth
                    onClick={() => setShowInviteModal(false)}
                  >
                    CANCEL
                  </BrutalistButton>
                  <BrutalistButton
                    type="submit"
                    variant="primary"
                    fullWidth
                    icon={<UserPlus size={15} />}
                  >
                    DISPATCH INVITATION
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
