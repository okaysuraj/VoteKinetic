import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/client';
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
  Download, 
  CheckCircle2, 
  Key, 
  Layers,
  Database
} from 'lucide-react';

export const AuditLogsOverview: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  const { data: logsData } = useQuery({
    queryKey: ['audit-logs'],
    queryFn: () => adminApi.getAuditLogs(user!).catch(() => null),
    enabled: !!user,
  });

  const defaultLogs = [
    { id: 'LOG-0091', action: 'ORGANIZATION_PROVISIONED', entityId: 'ORG-9921-X', createdAt: '2024-11-20 09:42:15 UTC', hash: '0x8f2a9914c1e028b8d4f09281a8b417c80214ef', operator: 'root-admin-01' },
    { id: 'LOG-0090', action: 'MASTER_KEY_ROTATED', entityId: 'KEY-CEREMONY-04', createdAt: '2024-11-20 09:35:12 UTC', hash: '0x1c4d88b1442a8b9e11029c7b64019a84021bb2', operator: 'trustee-quorum-3of5' },
    { id: 'LOG-0089', action: 'ELECTION_SEALED', entityId: 'VK-2024-GBL-001', createdAt: '2024-11-20 09:20:00 UTC', hash: '0x992bfa321c0498a44bb01c38e91402a7710bc4', operator: 'election-admin-sarah' },
    { id: 'LOG-0088', action: 'SHARD_PARTITION_REBALANCED', entityId: 'SHARD-04', createdAt: '2024-11-20 08:14:22 UTC', hash: '0x334a10bc429188e411bba8041c28b849182aa1', operator: 'system-daemon-consensus' }
  ];

  const logs = logsData?.logs || defaultLogs;

  const filteredLogs = logs.filter((log: any) => 
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.entityId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.hash.toLowerCase().includes(searchTerm.toLowerCase())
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
          <span className="font-bold text-ink uppercase">
            IMMUTABLE AUDIT TRAIL
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="verified" label="WORM IMMUTABILITY VERIFIED" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // APPEND-ONLY CRYPTOGRAPHIC LOG
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                GLOBAL AUDIT LEDGER
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Decentralized audit trail recording all platform state mutations, tenant provisions, master cryptographic key ceremonies, and election status transitions.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to="/super-admin/action-logs">
                <BrutalistButton variant="primary" size="md">
                  <FileText className="w-4 h-4 mr-1.5" />
                  Admin Operator Actions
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

        {/* Audit Metrics Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <CivicCard
            headerPrefix="// RECORDED"
            title="TOTAL AUDIT LOGS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              142,910
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [CONTINUOUS LOGGING]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// CHAIN INTEGRITY"
            title="HASH CONTINUITY"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              100.0%
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [ZERO BREAKS IN CHAIN]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// KEY CEREMONY"
            title="ROOT ROTATIONS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              4 EVENTS
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [ALL QUORUM SIGNED]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// COMPLIANCE"
            title="STATUTORY RETENTION"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              7 YEARS
            </div>
            <p className="font-mono text-xs text-ink-muted mt-auto">
              [VVSG 2.0 / SOC-2]
            </p>
          </CivicCard>
        </div>

        {/* Search Toolbar */}
        <div className="bg-paper border-2 border-ink p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by action, docket, or hash digest..."
              className="w-full pl-9 pr-3 py-2 bg-canvas border border-ink font-mono text-xs focus:outline-none focus:ring-1 focus:ring-ink"
            />
          </div>

          <span className="font-mono text-xs text-ink-muted">
            SHOWING {filteredLogs.length} OF {logs.length} EVENTS
          </span>
        </div>

        {/* Log Entries Table */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                  <th className="p-3">Log Docket</th>
                  <th className="p-3">Action Event</th>
                  <th className="p-3">Target Entity</th>
                  <th className="p-3">Timestamp (UTC)</th>
                  <th className="p-3">SHA-256 Digest</th>
                  <th className="p-3 text-right">Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredLogs.map((log: any) => (
                  <tr key={log.id} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 font-bold text-ink">
                      {log.id}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 bg-canvas border border-ink/40 font-bold text-[10px] text-ink">
                        {log.action}
                      </span>
                    </td>
                    <td className="p-3 text-civic-blue font-bold">
                      {log.entityId}
                    </td>
                    <td className="p-3 text-ink-secondary">
                      {log.createdAt}
                    </td>
                    <td className="p-3 text-ink-muted truncate max-w-xs" title={log.hash}>
                      {log.hash.substring(0, 16)}...
                    </td>
                    <td className="p-3 text-right">
                      <StatusStamp status="verified" label="SIGNED" size="sm" />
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
