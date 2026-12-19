import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ShieldAlert, ArrowLeft, Search, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';

export const AbuseDetection: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [resolutionNote, setResolutionNote] = useState('');
  const [submittingId, setSubmittingId] = useState<string | null>(null);

  const loadReports = async () => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const res = await adminApi.getAbuseReports(user);
      setEvents(res.reports || []);
    } catch (err: any) {
      setError(err?.message || 'Failed to load abuse reports.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, [user]);

  const handleResolve = async (reportId: string) => {
    if (!user) return;
    setSubmittingId(reportId);
    setError('');
    setNotice('');
    try {
      await adminApi.resolveAbuseReport(user, reportId, resolutionNote.trim() || 'Reviewed and resolved by super admin.');
      setEvents((prev) =>
        prev.map((r) => (r.id === reportId ? { ...r, status: 'RESOLVED', resolution: resolutionNote.trim() } : r))
      );
      setResolvingId(null);
      setResolutionNote('');
      setNotice('Abuse report marked RESOLVED.');
    } catch (err: any) {
      setError(err?.message || 'Failed to resolve report.');
    } finally {
      setSubmittingId(null);
    }
  };

  const filteredEvents = events.filter((e) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      String(e.reason || e.type || '').toLowerCase().includes(q) ||
      String(e.ipAddress || e.source || '').toLowerCase().includes(q) ||
      String(e.status || '').toLowerCase().includes(q)
    );
  });

  const openCount = events.filter((e) => e.status !== 'RESOLVED').length;
  const resolvedCount = events.filter((e) => e.status === 'RESOLVED').length;

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            INTRUSION & THREAT DEFENSE
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status={openCount > 0 ? 'pending' : 'verified'} label={`${openCount} OPEN`} size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // ABUSE REPORT TRIAGE
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                ABUSE & INTRUSION DEFENSE
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Review flagged security reports from the database and record resolution notes.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton variant="primary" size="md" onClick={loadReports} disabled={loading}>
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

        {notice && (
          <div className="bg-emerald-50 border-2 border-emerald-700 p-3 flex items-center gap-2 text-xs font-mono font-bold text-emerald-900">
            <CheckCircle2 size={16} />
            <span>{notice}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CivicCard headerPrefix="// TOTAL" title="ALL REPORTS" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : events.length}
            </div>
          </CivicCard>
          <CivicCard headerPrefix="// TRIAGE" title="OPEN REPORTS" shadow="default">
            <div className="text-3xl font-display font-extrabold text-amber-800 my-1">
              {loading ? '...' : openCount}
            </div>
          </CivicCard>
          <CivicCard headerPrefix="// CLOSED" title="RESOLVED REPORTS" shadow="default">
            <div className="text-3xl font-display font-extrabold text-emerald-800 my-1">
              {loading ? '...' : resolvedCount}
            </div>
          </CivicCard>
        </div>

        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" />
                Abuse Reports Queue
              </h2>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search reason, IP, status..."
                className="w-full pl-9 pr-3 py-1.5 bg-canvas border border-ink font-mono text-xs focus:outline-none focus:ring-1 focus:ring-ink"
              />
            </div>
          </div>

          {loading ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading abuse reports...</div>
          ) : filteredEvents.length === 0 ? (
            <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
              No abuse reports found.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredEvents.map((evt) => {
                const isResolved = evt.status === 'RESOLVED';
                return (
                  <div key={evt.id} className="border-2 border-ink p-4 bg-canvas space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <StatusStamp
                            status={isResolved ? 'verified' : 'pending'}
                            label={evt.status || 'OPEN'}
                            size="sm"
                          />
                          <span className="px-2 py-0.5 font-mono text-[10px] font-bold bg-paper border border-ink">
                            {evt.severity || 'MEDIUM'}
                          </span>
                          <span className="font-mono text-[11px] text-ink-muted">
                            {evt.createdAt ? new Date(evt.createdAt).toLocaleString() : 'N/A'}
                          </span>
                        </div>
                        <div className="font-display font-bold text-sm text-ink">
                          {evt.reason || evt.type || 'Flagged event'}
                        </div>
                        <div className="font-mono text-[11px] text-ink-secondary">
                          Source: {evt.ipAddress || evt.source || 'Unknown'} • ID: {String(evt.id).slice(0, 8)}
                        </div>
                        {evt.resolution && (
                          <div className="font-mono text-[11px] text-emerald-800">
                            Resolution: {evt.resolution}
                          </div>
                        )}
                      </div>

                      {!isResolved && (
                        <button
                          type="button"
                          onClick={() => {
                            setResolvingId(resolvingId === evt.id ? null : evt.id);
                            setResolutionNote('');
                          }}
                          className="px-3 py-1.5 border-2 border-ink bg-paper hover:bg-ink hover:text-paper font-mono text-xs font-bold uppercase self-start sm:self-center"
                        >
                          RESOLVE
                        </button>
                      )}
                    </div>

                    {resolvingId === evt.id && (
                      <div className="border-t border-ink/20 pt-3 flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          placeholder="Resolution note..."
                          value={resolutionNote}
                          onChange={(e) => setResolutionNote(e.target.value)}
                          className="flex-grow bg-paper border-2 border-ink px-3 py-1.5 font-mono text-xs text-ink focus:outline-none"
                        />
                        <button
                          type="button"
                          disabled={submittingId === evt.id}
                          onClick={() => handleResolve(evt.id)}
                          className="px-3 py-1.5 bg-ink text-paper border-2 border-ink font-mono text-xs font-bold uppercase disabled:opacity-50"
                        >
                          {submittingId === evt.id ? 'SAVING...' : 'CONFIRM RESOLVE'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setResolvingId(null)}
                          className="px-3 py-1.5 bg-paper text-ink border-2 border-ink font-mono text-xs font-bold uppercase"
                        >
                          CANCEL
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
