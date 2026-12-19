import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { RefreshCw, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const PAGE_SIZE = 20;
const ENTITY_FILTERS = ['', 'ELECTION', 'ORGANIZATION', 'SYSTEM', 'FEATURE_FLAG', 'USER'];

export const ObserverAuditView: React.FC = () => {
  const { user } = useAuth();
  const [logs, setLogs] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [entityType, setEntityType] = useState('');
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadLogs = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await adminApi.getAuditLogs(user, {
        entityType: entityType || undefined,
        limit: PAGE_SIZE,
        offset: page * PAGE_SIZE,
      });
      setLogs(res.logs || []);
      setTotal(res.total || 0);
    } catch (err: any) {
      setError(err?.message || 'Unable to load audit logs with current permissions.');
      setLogs([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, [user, entityType, page]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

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
            AUDIT LOG STREAM
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status="live" label="AUDIT STREAM" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // {total.toLocaleString()} TOTAL RECORDS
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                CRYPTOGRAPHIC AUDIT LOGS
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1 max-w-xl leading-relaxed">
                Paginated view of immutable audit events recorded in PostgreSQL, filterable by entity type.
              </p>
            </div>

            <div className="flex gap-2">
              <BrutalistButton variant="secondary" size="md" onClick={loadLogs} disabled={loading}>
                <RefreshCw className={`w-4 h-4 mr-1.5 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </BrutalistButton>
              <Link to="/observer/tally-audit">
                <BrutalistButton variant="primary" size="md">
                  Tally Audit
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        <div className="bg-paper border-2 border-ink p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <label className="font-mono text-xs font-bold uppercase text-ink">Entity Filter:</label>
            <select
              value={entityType}
              onChange={(e) => {
                setEntityType(e.target.value);
                setPage(0);
              }}
              className="bg-canvas border-2 border-ink px-2.5 py-1.5 font-mono text-xs font-bold text-ink focus:outline-none"
            >
              {ENTITY_FILTERS.map((ent) => (
                <option key={ent || 'ALL'} value={ent}>
                  {ent || 'ALL ENTITIES'}
                </option>
              ))}
            </select>
          </div>

          <div className="font-mono text-xs text-ink-secondary">
            Page {page + 1} of {totalPages}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{error}</span>
          </div>
        )}

        <CivicCard
          headerPrefix="// IMMUTABLE AUDIT TABLE"
          title={`AUDIT EVENTS (${logs.length})`}
          shadow="lg"
        >
          {loading ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading audit logs...</div>
          ) : logs.length === 0 ? (
            <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
              No audit events found for the selected filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                    <th className="p-3">TIMESTAMP</th>
                    <th className="p-3">ACTION</th>
                    <th className="p-3">ENTITY</th>
                    <th className="p-3">ACTOR</th>
                    <th className="p-3 text-right">ENTITY ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y border-b border-wire-subtle">
                  {logs.map((log, idx) => (
                    <tr key={log.id || idx} className="hover:bg-canvas/60 transition-colors">
                      <td className="p-3 text-ink-secondary whitespace-nowrap">
                        {log.createdAt ? new Date(log.createdAt).toLocaleString() : 'N/A'}
                      </td>
                      <td className="p-3 font-bold text-ink">{log.action}</td>
                      <td className="p-3">
                        <StatusStamp status="verified" label={log.entityType || 'SYSTEM'} size="sm" />
                      </td>
                      <td className="p-3 text-ink-secondary">{log.user?.email || log.userId || 'SYSTEM'}</td>
                      <td className="p-3 text-right text-ink-muted">
                        {log.entityId ? String(log.entityId).slice(0, 12) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="pt-4 mt-4 border-t-2 border-ink flex items-center justify-between">
            <BrutalistButton
              variant="outline"
              size="sm"
              disabled={page === 0 || loading}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              iconLeft={<ChevronLeft size={14} />}
            >
              PREVIOUS
            </BrutalistButton>
            <BrutalistButton
              variant="outline"
              size="sm"
              disabled={page + 1 >= totalPages || loading}
              onClick={() => setPage((p) => p + 1)}
              iconRight={<ChevronRight size={14} />}
            >
              NEXT
            </BrutalistButton>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="observer" />
    </div>
  );
};
