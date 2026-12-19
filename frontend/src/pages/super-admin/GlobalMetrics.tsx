import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi, systemApi } from '../../api/admin';
import { API_URL } from '../../config/api';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Globe, Activity, ArrowLeft, AlertCircle } from 'lucide-react';

type StreamStatus = 'connecting' | 'live' | 'polling' | 'offline';

export const GlobalMetrics: React.FC = () => {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState<any>(null);
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [streamStatus, setStreamStatus] = useState<StreamStatus>('connecting');
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let eventSource: EventSource | null = null;
    let pollTimer: ReturnType<typeof setInterval> | null = null;

    const startPollingFallback = () => {
      if (!active || !user || pollTimer) return;
      setStreamStatus('polling');
      const poll = () => {
        adminApi
          .getMetrics(user)
          .then((m) => {
            if (!active) return;
            setMetrics((prev: any) => ({ ...(prev || {}), ...m }));
            setStreamStatus('polling');
            setLastUpdated(new Date().toLocaleTimeString());
          })
          .catch(() => {
            if (!active) return;
            setStreamStatus('offline');
          });
      };
      poll();
      pollTimer = setInterval(poll, 10_000);
    };

    if (user) {
      setStreamStatus('connecting');

      Promise.all([adminApi.getMetrics(user), systemApi.getHealth(user)])
        .then(([m, h]) => {
          if (!active) return;
          setMetrics((prev: any) => ({ ...m, ...(prev || {}) }));
          setHealth(h);
          setLastUpdated(new Date().toLocaleTimeString());
        })
        .catch((err: any) => {
          if (!active) return;
          setError(err?.message || 'Failed to load platform metrics.');
          setStreamStatus('offline');
        })
        .finally(() => {
          if (active) setLoading(false);
        });

      user
        .getIdToken()
        .then((idToken) => {
          if (!active) return;
          const sseUrl = `${API_URL}/admin/metrics/live?token=${encodeURIComponent(idToken)}`;
          const es = new EventSource(sseUrl);
          eventSource = es;

          es.onopen = () => {
            if (!active) return;
            if (pollTimer) {
              clearInterval(pollTimer);
              pollTimer = null;
            }
            setStreamStatus('live');
          };

          es.onmessage = (event) => {
            if (!active) return;
            try {
              const live = JSON.parse(event.data) as {
                totalUsers?: number;
                totalElections?: number;
                totalVotes?: number;
              };
              setMetrics((prev: any) => ({
                ...(prev || {}),
                ...(live.totalUsers != null ? { totalUsers: live.totalUsers } : {}),
                ...(live.totalElections != null ? { totalElections: live.totalElections } : {}),
                ...(live.totalVotes != null ? { totalVotes: live.totalVotes } : {}),
              }));
              setStreamStatus('live');
              setLastUpdated(new Date().toLocaleTimeString());
            } catch {
              // Ignore malformed SSE payloads
            }
          };

          es.onerror = () => {
            if (!active) return;
            es.close();
            if (eventSource === es) eventSource = null;
            startPollingFallback();
          };
        })
        .catch(() => {
          if (!active) return;
          startPollingFallback();
        });
    }

    return () => {
      active = false;
      if (eventSource) {
        eventSource.close();
        eventSource = null;
      }
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
      }
    };
  }, [user]);

  const streamStampConfig: Record<StreamStatus, { status: 'live' | 'pending' | 'danger'; label: string }> = {
    live: { status: 'live', label: 'LIVE STREAM' },
    connecting: { status: 'pending', label: 'CONNECTING' },
    polling: { status: 'pending', label: 'POLLING' },
    offline: { status: 'danger', label: 'OFFLINE' },
  };
  const streamStamp = streamStampConfig[streamStatus];

  const nodes = [
    {
      id: 'VK-PRIMARY-PG',
      location: 'PostgreSQL Database',
      status: health?.dbConnection || 'UNKNOWN',
      heartbeat: health?.dbLatencyMs != null ? `${health.dbLatencyMs} ms latency` : 'N/A',
      metric: `${(metrics?.totalVotes ?? 0).toLocaleString()} Votes`,
    },
    {
      id: 'VK-CORE-API',
      location: `Node ${health?.nodeVersion || 'N/A'}`,
      status: health ? 'ONLINE' : 'UNKNOWN',
      heartbeat: health?.uptime != null ? `${Math.round(health.uptime)}s uptime` : 'N/A',
      metric: `${(metrics?.totalElections ?? 0).toLocaleString()} Elections`,
    },
    {
      id: 'VK-TENANTS',
      location: 'Multi-Tenant Organizations',
      status: metrics ? 'ACTIVE' : 'UNKNOWN',
      heartbeat: `${(metrics?.totalUsers ?? 0).toLocaleString()} Users`,
      metric: `${(metrics?.totalOrganizations ?? 0).toLocaleString()} Orgs`,
    },
  ];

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
            GLOBAL INFRASTRUCTURE METRICS
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <StatusStamp
                  status={streamStamp.status}
                  label={streamStamp.label}
                  size="sm"
                />
                <StatusStamp
                  status={health?.dbConnection === 'CONNECTED' ? 'verified' : 'pending'}
                  label={metrics?.systemHealth || health?.dbConnection || 'METRICS'}
                  size="sm"
                />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // {lastUpdated ? `UPDATED ${lastUpdated}` : 'LIVE PLATFORM COUNTS'}
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                GLOBAL INFRASTRUCTURE METRICS
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Aggregated user, organization, election, and vote totals alongside live backend runtime diagnostics.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to="/super-admin/health">
                <BrutalistButton variant="primary" size="md">
                  <Activity className="w-4 h-4 mr-1.5" />
                  Cluster Telemetry
                </BrutalistButton>
              </Link>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <CivicCard headerPrefix="// USERS" title="TOTAL USERS" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : (metrics?.totalUsers ?? 0).toLocaleString()}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              VOTERS: {(metrics?.totalVoters ?? 0).toLocaleString()}
            </p>
          </CivicCard>

          <CivicCard headerPrefix="// CONTESTS" title="TOTAL ELECTIONS" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : (metrics?.totalElections ?? 0).toLocaleString()}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              ACTIVE: {(metrics?.activeElections ?? 0).toLocaleString()}
            </p>
          </CivicCard>

          <CivicCard headerPrefix="// BALLOTS" title="TOTAL VOTES" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : (metrics?.totalVotes ?? 0).toLocaleString()}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              TURNOUT: {metrics?.globalTurnout != null ? `${metrics.globalTurnout}%` : 'N/A'}
            </p>
          </CivicCard>

          <CivicCard headerPrefix="// TENANTS" title="ORGANIZATIONS" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : (metrics?.totalOrganizations ?? 0).toLocaleString()}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              DB: {health?.dbConnection || 'UNKNOWN'}
            </p>
          </CivicCard>
        </div>

        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Core Service Status
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                  <th className="p-3">Service</th>
                  <th className="p-3">Component</th>
                  <th className="p-3">Metric</th>
                  <th className="p-3">Heartbeat</th>
                  <th className="p-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {nodes.map((node) => (
                  <tr key={node.id} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 font-bold text-ink">{node.id}</td>
                    <td className="p-3 text-ink-secondary font-sans">{node.location}</td>
                    <td className="p-3 text-civic-blue font-bold">{node.metric}</td>
                    <td className="p-3 text-ink-muted">{node.heartbeat}</td>
                    <td className="p-3 text-right">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                        {node.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
