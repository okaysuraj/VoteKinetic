import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  FileText, 
  ShieldCheck, 
  ArrowLeft, 
  Search, 
  UserCheck, 
  Layers, 
  AlertTriangle,
  Cpu
} from 'lucide-react';

export const AdminActionLogs: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const actionLogs = [
    {
      id: 'ACT-9912',
      timestamp: '2024-11-20 09:42:15 UTC',
      action: 'Candidate Slate Finalized',
      adminName: 'Sarah Chen (DOJ Root)',
      ipAddress: '192.168.1.104 (Enclave VPN)',
      status: 'verified' as const,
      statusLabel: 'VERIFIED'
    },
    {
      id: 'ACT-9911',
      timestamp: '2024-11-20 09:38:02 UTC',
      action: 'Eligibility Rule Modified',
      adminName: 'Marcus Thorne (Election Admin)',
      ipAddress: '213.45.12.98 (Remote Peer)',
      status: 'pending' as const,
      statusLabel: 'FLAGGED REVIEW'
    },
    {
      id: 'ACT-9910',
      timestamp: '2024-11-20 09:35:12 UTC',
      action: '3-of-5 Key Ceremony Completed',
      adminName: 'Lena Schmidt (Trustee Quorum)',
      ipAddress: '104.22.88.13 (HSM Enclave)',
      status: 'verified' as const,
      statusLabel: 'VERIFIED'
    },
    {
      id: 'ACT-9909',
      timestamp: '2024-11-20 08:20:44 UTC',
      action: 'Voter Roster RFC-4180 Ingested',
      adminName: 'Sarah Chen (DOJ Root)',
      ipAddress: '192.168.1.104 (Enclave VPN)',
      status: 'verified' as const,
      statusLabel: 'VERIFIED'
    }
  ];

  const filteredLogs = actionLogs.filter(log => 
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.adminName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <Link to="/super-admin/logs" className="hover:text-ink hover:underline">
            AUDIT TRAIL
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            ADMIN OPERATOR LOGS
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="OPERATOR ACTION TRACKING" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // ATTRIBUTED ED25519 SIGNATURES
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                ADMINISTRATIVE OPERATOR LOGS
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Cryptographically attributed record of administrative state mutations, eligibility filter changes, candidate approvals, and cryptographic key ceremony ceremonies.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to="/super-admin/logs">
                <BrutalistButton variant="primary" size="md">
                  Global Ledger Logs
                </BrutalistButton>
              </Link>
              <Link to="/super-admin">
                <BrutalistButton variant="secondary" size="md">
                  <ArrowLeft className="w-4 h-4 mr-1.5" />
                  Root Console
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Search Toolbar */}
        <div className="bg-paper border-2 border-ink p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by operator name, action, or docket..."
              className="w-full pl-9 pr-3 py-2 bg-canvas border border-ink font-mono text-xs focus:outline-none focus:ring-1 focus:ring-ink"
            />
          </div>

          <span className="font-mono text-xs text-ink-muted">
            SHOWING {filteredLogs.length} OF {actionLogs.length} OPERATOR EVENTS
          </span>
        </div>

        {/* Table */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                  <th className="p-3">Docket ID</th>
                  <th className="p-3">Operator Action</th>
                  <th className="p-3">Attributed Admin</th>
                  <th className="p-3">Timestamp (UTC)</th>
                  <th className="p-3">Source IP / Hardware</th>
                  <th className="p-3 text-right">Attestation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 font-bold text-ink">
                      {log.id}
                    </td>
                    <td className="p-3 text-ink font-bold">
                      {log.action}
                    </td>
                    <td className="p-3 text-civic-blue font-bold font-sans">
                      {log.adminName}
                    </td>
                    <td className="p-3 text-ink-secondary">
                      {log.timestamp}
                    </td>
                    <td className="p-3 text-ink-muted">
                      {log.ipAddress}
                    </td>
                    <td className="p-3 text-right">
                      <StatusStamp status={log.status} label={log.statusLabel} size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
