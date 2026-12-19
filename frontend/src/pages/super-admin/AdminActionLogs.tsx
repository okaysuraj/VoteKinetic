import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Search, RefreshCw, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const PAGE_SIZE = 20;

export const AdminActionLogs: React.FC = () => {
  const { user } = useAuth();
  const [logs, setLogs] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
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
        limit: PAGE_SIZE,
        offset: page * PAGE_SIZE,
      });
      setLogs(res.logs || []);
      setTotal(res.total ?? 0);
    } catch (err: any) {
      setError(err?.message || 'Failed to load admin action logs.');
      setLogs([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, [user, page]);

  const filteredLogs = logs.filter((log) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      String(log.action || '').toLowerCase().includes(q) ||
      String(log.entityType || '').toLowerCase().includes(q) ||
      String(log.entityId || '').toLowerCase().includes(q) ||
      String(log.user?.email || log.userId || '').toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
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

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="LIVE AUDIT LOGS" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // {total.toLocaleString()} TOTAL EVENTS
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                ADMINISTRATIVE OPERATOR LOGS
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Paginated history of real administrative mutations pulled from the PostgreSQL audit log table.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton variant="primary" size="md" onClick={loadLogs} disabled={loading}>
                <RefreshCw className={`w-4 h-4 mr-1.5 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </BrutalistButton>
              <Link to="/super-admin">
                <BrutalistButton variant="secondary" size="md">
                  <ArrowLeft className="w-4 h-4 mr-1.5" />
                  Root Console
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

        <div className="bg-paper border-2 border-ink p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter current page by action, actor, or entity..."
              className="w-full pl-9 pr-3 py-2 bg-canvas border border-ink font-mono text-xs focus:outline-none focus:ring-1 focus:ring-ink"
            />
          </div>

          <span className="font-mono text-xs text-ink-muted">
            PAGE {page + 1} / {totalPages} • SHOWING {filteredLogs.length} EVENTS
          </span>
        </div>

        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          {loading ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading action logs...</div>
          ) : filteredLogs.length === 0 ? (
            <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
              No audit events match your filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">Action</th>
                    <th className="p-3">Actor</th>
                    <th className="p-3">Entity</th>
                    <th className="p-3">Entity ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {filteredLogs.map((log, idx) => (
                    <tr key={log.id || idx} className="hover:bg-canvas/60 transition-colors">
                      <td className="p-3 text-ink-secondary whitespace-nowrap">
                        {log.createdAt ? new Date(log.createdAt).toLocaleString() : 'N/A'}
                      </td>
                      <td className="p-3 text-ink font-bold whitespace-nowrap">{log.action}</td>
                      <td className="p-3 text-civic-blue font-bold font-sans">
                        {log.user?.email || log.userId || 'SYSTEM'}
                      </td>
                      <td className="p-3 whitespace-nowrap">
                        <StatusStamp status="verified" label={log.entityType || 'SYSTEM'} size="sm" />
                      </td>
                      <td className="p-3 text-ink-muted whitespace-nowrap">
                        {log.entityId ? String(log.entityId).slice(0, 14) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="pt-4 border-t-2 border-ink flex items-center justify-between">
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
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
