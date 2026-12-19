import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { systemApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { RefreshCw, ArrowLeft, Globe, Server, AlertCircle } from 'lucide-react';

function formatUptime(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

function formatMB(bytes?: number): string {
  if (typeof bytes !== 'number') return 'N/A';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const PlatformSystemHealth: React.FC = () => {
  const { user } = useAuth();

  const { data: health, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ['system-health', user?.uid],
    queryFn: () => systemApi.getHealth(user!),
    enabled: !!user,
    refetchInterval: 30_000,
  });

  const dbConnected = health?.dbConnection === 'CONNECTED';
  const mem = health?.memoryUsage || {};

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
            SYSTEM HEALTH TELEMETRY
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp
                  status={dbConnected ? 'live' : isLoading ? 'pending' : 'closed'}
                  label={health?.dbConnection || (isLoading ? 'PROBING...' : 'UNKNOWN')}
                  size="sm"
                />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // AUTO-POLLING EVERY 30S
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                INFRASTRUCTURE TELEMETRY
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Real-time backend health probe reporting PostgreSQL connectivity, query latency, process uptime, Node.js runtime, and memory usage.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton
                variant="primary"
                size="md"
                onClick={() => refetch()}
                disabled={isFetching}
              >
                <RefreshCw className={`w-4 h-4 mr-1.5 ${isFetching ? 'animate-spin' : ''}`} />
                {isFetching ? 'PROBING...' : 'Probe Now'}
              </BrutalistButton>
              <Link to="/super-admin/metrics">
                <BrutalistButton variant="secondary" size="md">
                  <Globe className="w-4 h-4 mr-1.5" />
                  Global Metrics
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{(error as Error).message}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <CivicCard headerPrefix="// DATABASE" title="DB CONNECTION" shadow="default">
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              {isLoading ? '...' : health?.dbConnection || 'UNKNOWN'}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              LATENCY: {health?.dbLatencyMs != null ? `${health.dbLatencyMs} ms` : 'N/A'}
            </p>
          </CivicCard>

          <CivicCard headerPrefix="// RUNTIME" title="PROCESS UPTIME" shadow="default">
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              {isLoading ? '...' : health?.uptime != null ? formatUptime(health.uptime) : 'N/A'}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              NODE: {health?.nodeVersion || 'N/A'}
            </p>
          </CivicCard>

          <CivicCard headerPrefix="// MEMORY" title="HEAP USED / TOTAL" shadow="default">
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              {isLoading ? '...' : `${formatMB(mem.heapUsed)} / ${formatMB(mem.heapTotal)}`}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              RSS: {formatMB(mem.rss)}
            </p>
          </CivicCard>

          <CivicCard headerPrefix="// TIMESTAMP" title="LAST PROBE" shadow="default">
            <div className="text-base font-mono font-extrabold text-ink my-1">
              {health?.timestamp ? new Date(health.timestamp).toLocaleTimeString() : 'N/A'}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              EXTERNAL: {formatMB(mem.external)}
            </p>
          </CivicCard>
        </div>

        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
              <Server className="w-4 h-4" />
              Raw Health Diagnostics
            </h2>
          </div>

          <pre className="bg-canvas border-2 border-ink p-4 font-mono text-xs overflow-x-auto text-ink">
            {health ? JSON.stringify(health, null, 2) : isLoading ? 'Probing /api/system/health...' : 'No data available.'}
          </pre>
        </div>

        <div className="flex justify-between items-center pt-2">
          <Link to="/super-admin" className="inline-flex items-center gap-1.5 font-mono text-xs text-ink hover:underline font-bold">
            <ArrowLeft className="w-4 h-4" />
            RETURN TO ROOT CONSOLE
          </Link>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
