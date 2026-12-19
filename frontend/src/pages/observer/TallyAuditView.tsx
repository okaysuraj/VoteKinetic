import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { RefreshCw, ArrowLeft, Layers, AlertCircle } from 'lucide-react';

export const TallyAuditView: React.FC = () => {
  const { user } = useAuth();
  const [verifying, setVerifying] = useState(false);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [totalLogs, setTotalLogs] = useState(0);
  const [error, setError] = useState('');

  const fetchAuditData = async () => {
    if (!user) return;
    setVerifying(true);
    setError('');
    try {
      const res = await adminApi.getAuditLogs(user, { limit: 25 });
      setAuditLogs(res.logs || []);
      setTotalLogs(res.total ?? 0);
    } catch (err: any) {
      setError(err?.message || 'Unable to load audit log records.');
      setAuditLogs([]);
      setTotalLogs(0);
    } finally {
      setVerifying(false);
    }
  };

  useEffect(() => {
    fetchAuditData();
  }, [user]);

  const distinctEntities = new Set(auditLogs.map((l) => l.entityType).filter(Boolean)).size;

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/observer/elections" className="hover:text-ink hover:underline">
            OBSERVER ROSTER
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            TALLY AUDIT TERMINAL
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="AUDIT LEDGER" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // REAL DATABASE AUDIT RECORDS
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                TALLY AUDIT TERMINAL
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Live audit log entries retrieved from PostgreSQL for independent verification of election and tally events.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton
                variant="primary"
                size="md"
                onClick={fetchAuditData}
                disabled={verifying}
              >
                <RefreshCw className={`w-4 h-4 mr-1.5 ${verifying ? 'animate-spin' : ''}`} />
                {verifying ? 'REFRESHING...' : 'Refresh Audit Log'}
              </BrutalistButton>
              <Link to="/observer/results">
                <BrutalistButton variant="secondary" size="md">
                  View Tally Results
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CivicCard headerPrefix="// TOTAL RECORDS" title="AUDIT LOG ENTRIES" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {totalLogs.toLocaleString()}
            </div>
            <p className="font-mono text-xs text-ink-secondary font-bold mt-auto">
              [LIVE COUNT]
            </p>
          </CivicCard>

          <CivicCard headerPrefix="// PAGE SAMPLE" title="RECENT EVENTS LOADED" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {auditLogs.length}
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [LIMIT 25]
            </p>
          </CivicCard>

          <CivicCard headerPrefix="// SCOPE" title="ENTITY CATEGORIES" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {distinctEntities}
            </div>
            <p className="font-mono text-xs text-ink-secondary font-bold mt-auto">
              [DISTINCT TYPES]
            </p>
          </CivicCard>
        </div>

        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-extrabold text-base uppercase text-ink flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Audit Log Records
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              REAL-TIME DB QUERY
            </span>
          </div>

          {verifying && auditLogs.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading audit records...</div>
          ) : auditLogs.length === 0 ? (
            <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
              No audit log records returned.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">Action</th>
                    <th className="p-3">Entity Type</th>
                    <th className="p-3">Entity ID</th>
                    <th className="p-3">Actor</th>
                    <th className="p-3 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {auditLogs.map((log, idx) => (
                    <tr key={log.id || idx} className="hover:bg-canvas/60 transition-colors">
                      <td className="p-3 text-ink-secondary whitespace-nowrap">
                        {log.createdAt ? new Date(log.createdAt).toLocaleString() : 'N/A'}
                      </td>
                      <td className="p-3 font-bold text-ink whitespace-nowrap">
                        {log.action}
                      </td>
                      <td className="p-3 whitespace-nowrap">
                        <StatusStamp status="verified" label={log.entityType || 'SYSTEM'} size="sm" />
                      </td>
                      <td className="p-3 text-ink-muted whitespace-nowrap">
                        {log.entityId ? String(log.entityId).slice(0, 12) : '—'}
                      </td>
                      <td className="p-3 text-ink-secondary whitespace-nowrap">
                        {log.user?.email || log.userId || 'SYSTEM'}
                      </td>
                      <td className="p-3 text-right text-ink-muted max-w-xs truncate">
                        {log.details ? (typeof log.details === 'string' ? log.details : JSON.stringify(log.details)) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center pt-2">
          <Link to="/observer/elections" className="inline-flex items-center gap-1.5 font-mono text-xs text-ink hover:underline font-bold">
            <ArrowLeft className="w-4 h-4" />
            RETURN TO MONITORED ELECTIONS
          </Link>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
