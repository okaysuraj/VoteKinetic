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
import { ArrowLeft, Play, Pause, BarChart3, RefreshCw, AlertCircle, Activity } from 'lucide-react';

export const LiveElectionMonitoring: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [selectedElectionId, setSelectedElectionId] = useState(id || '');
  const [actionBusy, setActionBusy] = useState(false);
  const [actionError, setActionError] = useState('');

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

  const { data: logsRes } = useQuery({
    queryKey: ['audit-logs', 'ELECTION', selectedElectionId, user?.uid],
    queryFn: () => adminApi.getAuditLogs(user!, { entityType: 'ELECTION', limit: 25 }),
    enabled: !!user && !!selectedElectionId,
    refetchInterval: 30_000,
  });

  const electionLogs = (logsRes?.logs || []).filter(
    (log: any) => !selectedElectionId || log.entityId === selectedElectionId
  );

  const handleTogglePause = async () => {
    if (!user || !selectedElectionId || !analytics) return;
    setActionBusy(true);
    setActionError('');
    try {
      if (analytics.status === 'PAUSED') {
        await electionApi.updateStatus(user, selectedElectionId, 'ACTIVE');
      } else {
        await adminApi.pauseElection(user, selectedElectionId);
      }
      await refetch();
    } catch (err: any) {
      setActionError(err?.message || 'Failed to update election status.');
    } finally {
      setActionBusy(false);
    }
  };

  const isPaused = analytics?.status === 'PAUSED';
  const isActive = analytics?.status === 'ACTIVE';

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <div className="flex items-center gap-2">
            {selectedElectionId && (
              <Link
                to={`/admin/elections/${selectedElectionId}/turnout`}
                className="font-mono text-xs font-bold text-ink hover:underline flex items-center gap-1"
              >
                <BarChart3 size={13} />
                <span>[TURNOUT]</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => refetch()}
              className={`font-mono text-xs font-bold border-2 border-ink bg-paper px-2.5 py-1 hover:bg-ink hover:text-paper transition-colors flex items-center gap-1`}
              title="Refresh analytics"
            >
              <RefreshCw size={12} className={isFetching ? 'animate-spin' : ''} />
              <span>REFRESH</span>
            </button>
            <button
              type="button"
              disabled={actionBusy || !selectedElectionId || analytics?.status === 'CLOSED' || analytics?.status === 'ARCHIVED'}
              onClick={handleTogglePause}
              className="font-mono text-xs font-bold border-2 border-ink bg-paper px-2.5 py-1 hover:bg-ink hover:text-paper disabled:opacity-40 transition-colors flex items-center gap-1"
            >
              {isPaused ? <Play size={12} /> : <Pause size={12} />}
              <span>{actionBusy ? 'UPDATING...' : isPaused ? 'RESUME ELECTION' : 'PAUSE ELECTION'}</span>
            </button>
          </div>
        </div>

        {(error || actionError) && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{actionError || (error as Error)?.message}</span>
          </div>
        )}

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-wire-hairline pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp
                  status={isActive ? 'live' : isPaused ? 'draft' : 'verified'}
                  label={analytics?.status || 'MONITORING'}
                  size="sm"
                />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // AUTO-POLLING EVERY 30S
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                {analytics?.title || 'LIVE ELECTION MONITORING'}
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Live turnout metrics and audit activity pulled directly from the backend database.
              </p>
            </div>

            {elections.length > 0 && (
              <div className="w-full md:w-72">
                <label className="font-mono text-[10px] font-bold uppercase text-ink-muted block mb-1">
                  Monitored Election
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
                Total Votes Cast
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                {isLoading ? '...' : (analytics?.totalVotes ?? 0).toLocaleString()}
              </span>
              <span className="font-mono text-[10px] text-ink-secondary block font-bold">
                RECORDED IN DATABASE
              </span>
            </div>

            <div className="border-2 border-ink p-4 bg-canvas space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted block">
                Eligible Voters
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                {isLoading ? '...' : (analytics?.totalEligible ?? 0).toLocaleString()}
              </span>
              <span className="font-mono text-[10px] text-ink-secondary block font-bold">
                REGISTERED ROLL
              </span>
            </div>

            <div className="border-2 border-ink p-4 bg-canvas space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted block">
                Turnout Rate
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                {isLoading ? '...' : `${(analytics?.turnoutPercentage ?? 0).toFixed(1)}%`}
              </span>
              <span className="font-mono text-[10px] text-ink-secondary block font-bold">
                STATUS: {analytics?.status || 'N/A'}
              </span>
            </div>
          </div>
        </section>

        <CivicCard
          headerPrefix="// ELECTION AUDIT STREAM"
          title="RECENT ACTIVITY"
          shadow="lg"
        >
          <div className="space-y-4">
            {electionLogs.length === 0 ? (
              <div className="py-8 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
                No audit log events recorded for this election yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse font-mono text-xs">
                  <thead>
                    <tr className="border-b-2 border-ink bg-canvas text-left">
                      <th className="p-3 font-bold uppercase">Timestamp</th>
                      <th className="p-3 font-bold uppercase">Action</th>
                      <th className="p-3 font-bold uppercase">Actor</th>
                      <th className="p-3 font-bold uppercase text-center">Entity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y border-b-2 border-ink">
                    {electionLogs.map((log: any, idx: number) => (
                      <tr key={log.id || idx} className="hover:bg-bone transition-colors">
                        <td className="p-3 text-ink-secondary whitespace-nowrap">
                          {log.createdAt ? new Date(log.createdAt).toLocaleString() : 'N/A'}
                        </td>
                        <td className="p-3 font-bold text-ink flex items-center gap-2">
                          <Activity size={14} className="text-ink shrink-0" />
                          <span>{log.action}</span>
                        </td>
                        <td className="p-3 text-ink-secondary">{log.user?.email || log.userId || 'SYSTEM'}</td>
                        <td className="p-3 text-center">
                          <StatusStamp status="verified" label={log.entityType || 'ELECTION'} size="sm" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex justify-between items-center pt-2">
              <span className="font-mono text-xs text-ink-secondary">
                Refreshing every 30 seconds via React Query.
              </span>
              {selectedElectionId && (
                <Link to={`/admin/elections/${selectedElectionId}/results`}>
                  <BrutalistButton variant="primary" icon={<BarChart3 size={14} />}>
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
