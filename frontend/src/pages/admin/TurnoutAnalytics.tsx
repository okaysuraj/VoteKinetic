import React, { useEffect, useState } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { adminApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { ArrowLeft, Download, BarChart3, AlertCircle } from 'lucide-react';

function csvCell(value: unknown): string {
  const s = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
}

export const TurnoutAnalytics: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [selectedElectionId, setSelectedElectionId] = useState(id || '');

  const { data: electionsRes } = useQuery({
    queryKey: ['elections', 'all', user?.uid],
    queryFn: () => electionApi.listAll(user!),
    enabled: !!user,
  });

  const elections = electionsRes?.elections || [];

  useEffect(() => {
    if (id) {
      setSelectedElectionId(id);
    } else if (!selectedElectionId && elections.length > 0) {
      setSelectedElectionId(elections[0].id);
    }
  }, [id, elections, selectedElectionId]);

  const { data: analytics, isLoading, error } = useQuery({
    queryKey: ['turnout-analytics', selectedElectionId, user?.uid],
    queryFn: () => adminApi.getTurnoutAnalytics(user!, selectedElectionId),
    enabled: !!user && !!selectedElectionId,
  });

  const timeSeries = analytics?.timeSeries || [];
  const maxCount = Math.max(1, ...timeSeries.map((d) => d.count));

  const handleExportCsv = () => {
    if (!analytics) return;
    const rows = [
      ['Election ID', 'Title', 'Status', 'Time Bucket', 'Vote Count'],
      ...(timeSeries.length > 0
        ? timeSeries.map((pt) => [analytics.electionId, analytics.title, analytics.status, pt.time, pt.count])
        : [[analytics.electionId, analytics.title, analytics.status, 'TOTAL', analytics.totalVotes]]),
    ];
    const csv = rows.map((row) => row.map(csvCell).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `turnout-analytics-${analytics.electionId.slice(0, 8)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/turnout"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Live Turnout</span>
          </Link>
          <span className="bg-ink text-paper px-2 py-0.5 font-mono text-xs font-bold">
            {analytics?.status || 'LIVE DATA'}
          </span>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{(error as Error).message}</span>
          </div>
        )}

        <CivicCard
          headerPrefix="// ELECTORAL TURNOUT ANALYSIS"
          title="TURNOUT ANALYTICS"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  {analytics?.title || 'Ballot Time-Series Metrics'}
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Real time-series submission distribution fetched from the backend analytics API.
                </p>
              </div>
              <button
                type="button"
                disabled={!analytics}
                onClick={handleExportCsv}
                className="font-mono text-xs font-bold border-2 border-ink bg-canvas px-3 py-1.5 hover:bg-ink hover:text-paper disabled:opacity-40 transition-colors flex items-center gap-1.5"
              >
                <Download size={13} />
                <span>EXPORT CSV</span>
              </button>
            </div>

            {elections.length > 0 && (
              <div>
                <label className="font-mono text-[11px] font-bold uppercase text-ink block mb-1">
                  Select Election
                </label>
                <select
                  value={selectedElectionId}
                  onChange={(e) => setSelectedElectionId(e.target.value)}
                  className="w-full sm:max-w-md bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none"
                >
                  {elections.map((el: any) => (
                    <option key={el.id} value={el.id}>
                      {el.title} ({el.status})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border-2 border-ink p-4 bg-canvas">
                <span className="font-mono text-[11px] uppercase text-ink-muted block">Total Eligible</span>
                <span className="font-display font-black text-2xl text-ink">
                  {isLoading ? '...' : (analytics?.totalEligible ?? 0).toLocaleString()}
                </span>
              </div>
              <div className="border-2 border-ink p-4 bg-canvas">
                <span className="font-mono text-[11px] uppercase text-ink-muted block">Total Votes</span>
                <span className="font-display font-black text-2xl text-ink">
                  {isLoading ? '...' : (analytics?.totalVotes ?? 0).toLocaleString()}
                </span>
              </div>
              <div className="border-2 border-ink p-4 bg-canvas">
                <span className="font-mono text-[11px] uppercase text-ink-muted block">Turnout Rate</span>
                <span className="font-display font-black text-2xl text-ink">
                  {isLoading ? '...' : `${(analytics?.turnoutPercentage ?? 0).toFixed(1)}%`}
                </span>
              </div>
            </div>

            <div className="border-2 border-ink p-5 bg-paper space-y-4">
              <div className="flex items-center justify-between border-b border-ink/20 pb-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink flex items-center gap-1.5">
                  <BarChart3 size={14} />
                  Votes Over Time
                </span>
                <span className="font-mono text-[10px] bg-canvas border border-ink px-2 py-0.5 font-bold">
                  {timeSeries.length} BUCKETS
                </span>
              </div>

              {isLoading ? (
                <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading analytics...</div>
              ) : timeSeries.length === 0 ? (
                <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
                  No time-series vote data available for this election yet.
                </div>
              ) : (
                <div className="h-52 flex items-end justify-between gap-2 pt-6 px-2 border-b-2 border-ink overflow-x-auto">
                  {timeSeries.map((pt, i) => {
                    const heightPct = Math.max(4, Math.round((pt.count / maxCount) * 100));
                    return (
                      <div key={i} className="flex-1 min-w-[44px] flex flex-col items-center gap-1 h-full justify-end">
                        <span className="font-mono text-[10px] font-bold text-ink">{pt.count}</span>
                        <div
                          className="w-full bg-ink border-2 border-ink transition-all"
                          style={{ height: `${heightPct}%` }}
                          title={`${pt.time}: ${pt.count} votes`}
                        />
                        <span className="font-mono text-[10px] text-ink-secondary font-bold truncate max-w-full">
                          {pt.time}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex justify-between items-center pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/turnout')}
                icon={<ArrowLeft size={16} />}
              >
                RETURN TO LIVE STREAM
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                onClick={() => navigate('/admin/dashboard')}
              >
                ADMIN CONSOLE
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
