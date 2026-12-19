import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { adminApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, BarChart3, RefreshCw, AlertCircle } from 'lucide-react';

export const LiveTurnout: React.FC = () => {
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
      const activeFirst = elections.find((e: any) => e.status === 'ACTIVE') || elections[0];
      setSelectedElectionId(activeFirst.id);
    }
  }, [id, elections, selectedElectionId]);

  const {
    data: analytics,
    isLoading,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ['turnout-analytics', selectedElectionId, user?.uid],
    queryFn: () => adminApi.getTurnoutAnalytics(user!, selectedElectionId),
    enabled: !!user && !!selectedElectionId,
    refetchInterval: 30_000,
  });

  const timeSeries = analytics?.timeSeries || [];
  const pct = Math.min(100, Math.max(0, analytics?.turnoutPercentage ?? 0));

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to={selectedElectionId ? `/admin/elections/${selectedElectionId}/analytics` : '/admin/analytics'}
              className="font-mono text-xs font-bold text-ink hover:underline flex items-center gap-1"
            >
              <BarChart3 size={13} />
              <span>[ANALYTICS]</span>
            </Link>
            <button
              type="button"
              onClick={() => refetch()}
              className="p-1 border border-ink hover:bg-ink hover:text-paper transition-colors"
              title="Refresh turnout"
            >
              <RefreshCw size={13} className={isFetching ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{(error as Error).message}</span>
          </div>
        )}

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-wire-hairline pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp
                  status={analytics?.status === 'ACTIVE' ? 'live' : 'verified'}
                  label={analytics?.status || 'TURNOUT'}
                  size="sm"
                />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // LIVE 30S POLLING
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                {analytics?.title || 'LIVE TURNOUT TELEMETRY'}
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Real-time ballot submission counts and electorate participation percentage.
              </p>
            </div>

            {elections.length > 0 && (
              <div className="w-full md:w-72">
                <label className="font-mono text-[10px] font-bold uppercase text-ink-muted block mb-1">
                  Election
                </label>
                <select
                  value={selectedElectionId}
                  onChange={(e) => setSelectedElectionId(e.target.value)}
                  className="w-full bg-canvas border-2 border-ink p-2 font-mono text-xs font-bold text-ink focus:outline-none"
                >
                  {elections.map((el: any) => (
                    <option key={el.id} value={el.id}>
                      {el.title} ({el.status})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="border-2 border-ink p-4 bg-canvas space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted block">
                Total Ballots Recorded
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                {isLoading ? '...' : (analytics?.totalVotes ?? 0).toLocaleString()}
              </span>
            </div>

            <div className="border-2 border-ink p-4 bg-canvas space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted block">
                Eligible Voters
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                {isLoading ? '...' : (analytics?.totalEligible ?? 0).toLocaleString()}
              </span>
            </div>

            <div className="border-2 border-ink p-4 bg-canvas space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted block">
                Turnout Percentage
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                {isLoading ? '...' : `${pct.toFixed(1)}%`}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between font-mono text-xs font-bold text-ink">
              <span>ELECTORATE PARTICIPATION</span>
              <span>
                {pct.toFixed(1)}% ({(analytics?.totalVotes ?? 0).toLocaleString()} OF {(analytics?.totalEligible ?? 0).toLocaleString()})
              </span>
            </div>
            <div className="h-6 border-2 border-ink bg-canvas p-0.5 overflow-hidden">
              <div className="h-full bg-ink transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </section>

        <CivicCard
          headerPrefix="// TIME-SERIES BUCKETS"
          title="BALLOT INGESTION TIMELINE"
          shadow="lg"
        >
          <div className="space-y-4">
            {timeSeries.length === 0 ? (
              <div className="py-8 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
                No votes have been recorded in time-series buckets for this election yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse font-mono text-xs">
                  <thead>
                    <tr className="border-b-2 border-ink bg-canvas text-left">
                      <th className="p-3 font-bold uppercase">Time Window</th>
                      <th className="p-3 font-bold uppercase text-right">Votes Recorded</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y border-b-2 border-ink">
                    {timeSeries.map((bucket, idx) => (
                      <tr key={idx} className="hover:bg-bone transition-colors">
                        <td className="p-3 font-bold text-ink">{bucket.time}</td>
                        <td className="p-3 text-right font-black text-ink">{bucket.count.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex justify-between items-center pt-2">
              <span className="font-mono text-xs text-ink-secondary">
                Polled automatically every 30 seconds.
              </span>
              <Link to={selectedElectionId ? `/admin/elections/${selectedElectionId}/analytics` : '/admin/analytics'}>
                <BrutalistButton variant="primary" icon={<BarChart3 size={14} />}>
                  VIEW ANALYTICS
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
