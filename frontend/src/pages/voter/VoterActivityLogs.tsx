import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/account';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ShieldAlert, Download, ArrowLeft, ShieldCheck, AlertTriangle } from 'lucide-react';

export const VoterActivityLogs: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    userApi.getActivityLogs(user)
      .then(res => setLogs(res.activity || []))
      .catch((err: any) => setError(err?.message || 'Failed to load activity logs.'))
      .finally(() => setLoading(false));
  }, [user]);

  const handleExportCsv = () => {
    if (logs.length === 0) return;
    const headers = ['id', 'createdAt', 'action', 'entityType', 'entityId', 'details'];
    const escapeCell = (val: any) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = logs.map(log =>
      [log.id, log.createdAt, log.action, log.entityType, log.entityId, typeof log.details === 'string' ? log.details : JSON.stringify(log.details ?? '')]
        .map(escapeCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `votekinetic-activity-logs-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <StatusStamp status="live" label="AUDIT LOG" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">
                {logs.length} EVENTS LOADED
              </span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
              ACTIVITY AUDIT LOGS
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Account audit events recorded in the database for your authenticated user account.
            </p>
          </div>

          <BrutalistButton
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            disabled={logs.length === 0}
            iconLeft={<Download size={14} />}
            className="shrink-0"
          >
            EXPORT CSV
          </BrutalistButton>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border-2 border-civic-red font-mono text-xs text-civic-red font-bold flex items-center gap-2">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        <CivicCard
          headerPrefix="// AUDIT TRAIL"
          title="ACCOUNT EVENTS"
          shadow="lg"
          className="w-full"
        >
          {loading ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">
              LOADING ACTIVITY LOGS...
            </div>
          ) : logs.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">
              No audit log entries found for your account.
            </div>
          ) : (
            <div className="space-y-3">
              {logs.map((log) => {
                const actionUpper = String(log.action || '').toUpperCase();
                const isWarning = actionUpper.includes('FAIL') || actionUpper.includes('DENY') || actionUpper.includes('ERROR') || actionUpper.includes('BLOCK');
                return (
                  <div
                    key={log.id}
                    className="p-4 bg-canvas border-2 border-ink flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs hover:bg-paper transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 border border-ink flex items-center justify-center shrink-0 ${
                        isWarning ? 'bg-red-100 text-red-900' : 'bg-paper text-ink'
                      }`}>
                        {isWarning ? <ShieldAlert size={18} /> : <ShieldCheck size={18} />}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-sm uppercase text-ink break-words">
                          {log.action}
                        </h3>
                        <p className="text-ink-muted text-[11px]">
                          {log.createdAt ? new Date(log.createdAt).toLocaleString('en-GB', { timeZone: 'UTC', hour12: false }) + ' UTC' : '—'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 border-wire-subtle pt-2 sm:pt-0">
                      <div className="sm:text-right">
                        <span className="text-[10px] font-bold text-ink-muted uppercase block">
                          {log.entityType || 'SYSTEM'}
                        </span>
                        <code className="text-ink font-bold break-all">
                          {log.entityId || '—'}
                        </code>
                      </div>
                      <span className={`px-2 py-0.5 border text-[10px] font-bold uppercase shrink-0 ${
                        isWarning
                          ? 'bg-red-100 border-red-800 text-red-900'
                          : 'bg-emerald-100 border-emerald-800 text-emerald-800'
                      }`}>
                        [{isWarning ? 'ALERT' : 'LOGGED'}]
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CivicCard>

        <div className="pt-2">
          <BrutalistButton
            variant="outline"
            size="md"
            fullWidth
            onClick={() => navigate('/dashboard')}
            iconLeft={<ArrowLeft size={16} />}
          >
            RETURN TO DASHBOARD
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
