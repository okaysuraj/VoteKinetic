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
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Clock, AlertCircle } from 'lucide-react';

export const ChartsGraphsView: React.FC = () => {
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
  const maxVal = Math.max(1, ...timeSeries.map((d) => d.count));
  const peakBucket = timeSeries.reduce(
    (best, cur) => (cur.count > (best?.count ?? -1) ? cur : best),
    null as { time: string; count: number } | null
  );

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={selectedElectionId ? `/admin/elections/${selectedElectionId}/results` : '/admin/dashboard'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Election Results Overview</span>
          </Link>
          <span className="bg-ink text-paper px-2 py-0.5 font-mono text-xs font-bold">
            LIVE TIME-SERIES
          </span>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{(error as Error).message}</span>
          </div>
        )}

        <CivicCard
          headerPrefix="// GRAPHICAL TABULATION TELEMETRY"
          title="BALLOT VELOCITY CHARTS"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  {analytics?.title || 'Ballot Ingestion Charts'}
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Temporal vote distribution built exclusively from live backend turnout analytics.
                </p>
              </div>
              <StatusStamp
                status={analytics?.status === 'ACTIVE' ? 'live' : 'verified'}
                label={analytics?.status || 'DATA'}
              />
            </div>

            {!id && elections.length > 0 && (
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

            <div className="border-2 border-ink p-5 bg-paper space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/20 pb-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink flex items-center gap-1.5">
                  <Clock size={14} />
                  Votes Recorded Per Time Bucket
                </span>
                {peakBucket && (
                  <span className="font-mono text-[10px] bg-canvas border border-ink px-2 py-0.5 font-bold">
                    PEAK: {peakBucket.count} @ {peakBucket.time}
                  </span>
                )}
              </div>

              {isLoading ? (
                <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading chart data...</div>
              ) : timeSeries.length === 0 ? (
                <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
                  No time-series data recorded yet for this election.
                </div>
              ) : (
                <div className="h-52 flex items-end justify-between gap-2 pt-6 px-2 border-b-2 border-ink overflow-x-auto">
                  {timeSeries.map((d, i) => {
                    const heightPercent = Math.max(4, (d.count / maxVal) * 100);
                    return (
                      <div key={i} className="flex-1 min-w-[44px] flex flex-col items-center gap-1.5 h-full justify-end">
                        <span className="font-mono text-[10px] font-bold text-ink">
                          {d.count}
                        </span>
                        <div
                          className="w-full bg-ink hover:bg-ink-secondary transition-all border-2 border-ink"
                          style={{ height: `${heightPercent}%` }}
                          title={`${d.time}: ${d.count} ballots`}
                        />
                        <span className="font-mono text-[10px] text-ink-secondary font-bold truncate max-w-full">
                          {d.time}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="border-2 border-ink p-5 bg-paper space-y-3">
              <div className="flex justify-between font-mono text-xs">
                <span className="font-bold text-ink uppercase">Electorate Turnout Progress</span>
                <span className="font-black text-ink">
                  {(analytics?.turnoutPercentage ?? 0).toFixed(1)}% ({analytics?.totalVotes ?? 0} / {analytics?.totalEligible ?? 0})
                </span>
              </div>
              <div className="h-5 border-2 border-ink bg-canvas p-0.5">
                <div
                  className="h-full bg-ink transition-all"
                  style={{ width: `${Math.min(100, Math.max(0, analytics?.turnoutPercentage ?? 0))}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                icon={<ArrowLeft size={16} />}
              >
                RETURN TO OVERVIEW
              </BrutalistButton>
              {selectedElectionId && (
                <Link to={`/admin/elections/${selectedElectionId}/result-export`}>
                  <BrutalistButton variant="primary">
                    PROCEED TO RESULT EXPORT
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
