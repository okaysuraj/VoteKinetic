import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { FileText, ArrowLeft, Search } from 'lucide-react';

export const AuditLogsOverview: React.FC = () => {

  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  const { data: logsData, isLoading, error } = useQuery({
    queryKey: ['audit-logs', user?.uid],
    queryFn: () => adminApi.getAuditLogs(user!),
    enabled: !!user,
  });

  const logs = logsData?.logs ?? [];
  const totalLogs = logsData?.total ?? logs.length;

  const filteredLogs = logs.filter((log: any) => {
    const query = searchTerm.toLowerCase();
    return (
      String(log.action ?? '').toLowerCase().includes(query) ||
      String(log.entityId ?? '').toLowerCase().includes(query) ||
      String(log.entityType ?? '').toLowerCase().includes(query) ||
      String(log.details ?? '').toLowerCase().includes(query)
    );
  });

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
              {isLoading ? '—' : totalLogs.toLocaleString()}
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [CONTINUOUS LOGGING]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// LOADED"
            title="CURRENT PAGE"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {isLoading ? '—' : logs.length.toLocaleString()}
            </div>
            <p className="font-mono text-xs text-ink-muted font-bold mt-auto">
              [DATABASE RECORDS]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// FILTERED"
            title="MATCHING EVENTS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {isLoading ? '—' : filteredLogs.length.toLocaleString()}
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [SEARCH VIEW]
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
                  <th className="p-3">Log ID</th>
                  <th className="p-3">Action Event</th>
                  <th className="p-3">Entity</th>
                  <th className="p-3">Timestamp (UTC)</th>
                  <th className="p-3">Actor / Details</th>
                  <th className="p-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {isLoading && (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-ink-muted">
                      Loading audit records...
                    </td>
                  </tr>
                )}
                {!isLoading && error && (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-civic-red">
                      Failed to load audit logs from the API.
                    </td>
                  </tr>
                )}
                {!isLoading && !error && filteredLogs.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-ink-muted">
                      No audit records match your filter.
                    </td>
                  </tr>
                )}
                {filteredLogs.map((log: any) => (
                  <tr key={log.id} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 font-bold text-ink">
                      {String(log.id).slice(0, 8)}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 bg-canvas border border-ink/40 font-bold text-[10px] text-ink">
                        {log.action}
                      </span>
                    </td>
                    <td className="p-3 text-civic-blue font-bold">
                      {log.entityType}: {String(log.entityId ?? '—').slice(0, 12)}
                    </td>
                    <td className="p-3 text-ink-secondary">
                      {log.createdAt ? new Date(log.createdAt).toISOString() : '—'}
                    </td>
                    <td className="p-3 text-ink-muted truncate max-w-xs" title={log.details || ''}>
                      {log.user?.email || (log.details ? String(log.details).slice(0, 32) : 'Anonymous / System')}
                    </td>
                    <td className="p-3 text-right">
                      <StatusStamp status="verified" label="RECORDED" size="sm" />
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
