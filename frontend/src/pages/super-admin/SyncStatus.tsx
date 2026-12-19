import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { systemApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { RefreshCw, ArrowLeft, Layers, AlertCircle } from 'lucide-react';

export const SyncStatus: React.FC = () => {
  const { user } = useAuth();
  const [health, setHealth] = useState<any>(null);
  const [integrity, setIntegrity] = useState<any>(null);
  const [syncing, setSyncing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHealth = async () => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const h = await systemApi.getHealth(user);
      setHealth(h);
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch system health.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHealth();
  }, [user]);

  const handleVerifySync = async () => {
    if (!user) return;
    setSyncing(true);
    setError('');
    try {
      const [h, syncRes] = await Promise.all([
        systemApi.getHealth(user),
        systemApi.verifyIntegrity(user),
      ]);
      setHealth(h);
      setIntegrity(syncRes);
    } catch (err: any) {
      setError(err?.message || 'Verification failed.');
    } finally {
      setSyncing(false);
    }
  };

  const dbConnected = health?.dbConnection === 'CONNECTED';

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
            LEDGER SYNC TELEMETRY
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp
                  status={dbConnected ? 'live' : loading ? 'pending' : 'closed'}
                  label={health?.dbConnection || (loading ? 'CHECKING' : 'UNKNOWN')}
                  size="sm"
                />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // REAL DB & HASH VERIFICATION
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                LEDGER SYNC STATUS
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Live health status and cryptographic SHA-256 ballot hash verification directly against PostgreSQL.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton
                variant="primary"
                size="md"
                onClick={handleVerifySync}
                disabled={syncing}
              >
                <RefreshCw className={`w-4 h-4 mr-1.5 ${syncing ? 'animate-spin' : ''}`} />
                {syncing ? 'VERIFYING...' : 'Run Sync & Integrity Check'}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <CivicCard headerPrefix="// DATABASE" title="DB CONNECTION" shadow="default">
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : health?.dbConnection || 'UNKNOWN'}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              LATENCY: {health?.dbLatencyMs != null ? `${health.dbLatencyMs} ms` : 'N/A'}
            </p>
          </CivicCard>

          <CivicCard headerPrefix="// CHECKED" title="BALLOTS SCANNED" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {integrity ? integrity.checkedVotes.toLocaleString() : '—'}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              VERIFIED: {integrity ? integrity.verifiedVotes.toLocaleString() : '—'}
            </p>
          </CivicCard>

          <CivicCard headerPrefix="// MISMATCHES" title="HASH FAULTS" shadow="default">
            <div className={`text-3xl font-display font-extrabold my-1 ${integrity && integrity.mismatchedVotes > 0 ? 'text-red-700' : 'text-ink'}`}>
              {integrity ? integrity.mismatchedVotes.toLocaleString() : '—'}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              RATE: {integrity ? `${integrity.integrityRate}%` : '—'}
            </p>
          </CivicCard>

          <CivicCard headerPrefix="// RUNTIME" title="NODE UPTIME" shadow="default">
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              {health?.uptime != null ? `${Math.round(health.uptime)}s` : '—'}
            </div>
            <p className="font-mono text-xs text-ink-secondary mt-auto">
              {health?.nodeVersion || 'N/A'}
            </p>
          </CivicCard>
        </div>

        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Latest Verification Summary
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              {integrity?.verifiedAt ? new Date(integrity.verifiedAt).toLocaleString() : 'Not yet run'}
            </span>
          </div>

          {integrity ? (
            <div className="space-y-3 font-mono text-xs">
              <div className="bg-canvas border-2 border-ink p-4 text-ink font-bold">
                {integrity.message}
              </div>
              {integrity.mismatchedIds?.length > 0 && (
                <div className="bg-red-50 border-2 border-red-600 p-4 text-red-900 break-all">
                  Mismatched IDs: {integrity.mismatchedIds.join(', ')}
                </div>
              )}
            </div>
          ) : (
            <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
              Click "Run Sync & Integrity Check" to probe PostgreSQL health and verify encrypted ballot SHA-256 hashes.
            </div>
          )}
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
