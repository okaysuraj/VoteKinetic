import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { electionApi, type ElectionDetail } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export const ElectionStatusHistory: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [election, setElection] = useState<ElectionDetail | null>(null);
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!user || !id) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      try {
        const [electionRes, logsRes] = await Promise.all([
          electionApi.getById(user, id).catch(() => null),
          adminApi.getAuditLogs(user, { entityType: 'ELECTION', limit: 200 }),
        ]);
        if (!active) return;
        if (electionRes?.election) setElection(electionRes.election);
        const filtered = (logsRes.logs || []).filter((log: any) => log.entityId === id);
        setLogs(filtered);
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load election audit history.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [user, id]);

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <span className="bg-ink text-paper px-2 py-0.5 font-mono text-xs font-bold">
            #{id ? id.slice(0, 8) : 'N/A'}
          </span>
        </div>

        <CivicCard
          headerPrefix="// IMMUTABLE EVENT TIMELINE"
          title="ELECTORAL STATUS LIFECYCLE AUDIT"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  {election?.title || 'Consensus Transition Ledger'}
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Real audit log entries recorded for this election entity.
                </p>
              </div>
              <StatusStamp
                status={election?.status === 'ACTIVE' ? 'live' : election?.status === 'CLOSED' || election?.status === 'ARCHIVED' ? 'closed' : 'draft'}
                label={election?.status || 'AUDIT LOG'}
              />
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span className="font-mono font-bold">{error}</span>
              </div>
            )}

            {loading ? (
              <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading audit history...</div>
            ) : logs.length === 0 ? (
              <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
                No audit log events recorded for election {id || ''} yet.
              </div>
            ) : (
              <div className="space-y-4">
                {logs.map((evt, idx) => (
                  <div
                    key={evt.id || idx}
                    className="border-2 border-ink p-4 md:p-5 bg-paper space-y-3 shadow-brutal-sm"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-ink/20 pb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-ink text-paper font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </div>
                        <div>
                          <h3 className="font-display font-extrabold text-sm md:text-base text-ink uppercase">
                            {evt.action}
                          </h3>
                          <span className="font-mono text-xs text-ink-secondary">
                            {evt.createdAt ? new Date(evt.createdAt).toLocaleString() : 'Unknown time'}
                          </span>
                        </div>
                      </div>
                      <StatusStamp status="verified" label={evt.entityType || 'ELECTION'} />
                    </div>

                    <div className="font-mono text-xs text-ink-secondary space-y-1">
                      <div>Actor: <span className="text-ink font-bold">{evt.user?.email || evt.userId || 'SYSTEM'}</span></div>
                      {evt.details && (
                        <pre className="bg-canvas border border-ink p-2 text-[11px] overflow-x-auto text-ink">
                          {typeof evt.details === 'string' ? evt.details : JSON.stringify(evt.details, null, 2)}
                        </pre>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-between items-center pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/dashboard')}
                icon={<ArrowLeft size={16} />}
              >
                RETURN TO DASHBOARD
              </BrutalistButton>
              {id && (
                <Link to={`/admin/elections/${id}/results`}>
                  <BrutalistButton variant="primary">
                    VIEW RESULTS
                  </BrutalistButton>
                </Link>
              )}
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
