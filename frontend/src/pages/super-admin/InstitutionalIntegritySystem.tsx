import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { systemApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, RefreshCw, ShieldCheck, AlertCircle } from 'lucide-react';

interface IntegrityReport {
  success: boolean;
  checkedVotes: number;
  verifiedVotes: number;
  mismatchedVotes: number;
  mismatchedIds: string[];
  integrityRate: number;
  verifiedAt: string;
  message: string;
}

export const InstitutionalIntegritySystem: React.FC = () => {
  const { user } = useAuth();
  const [verifying, setVerifying] = useState(false);
  const [report, setReport] = useState<IntegrityReport | null>(null);
  const [error, setError] = useState('');

  const handleVerifyIntegrity = async () => {
    if (!user) return;
    setVerifying(true);
    setError('');
    try {
      const res = await systemApi.verifyIntegrity(user);
      setReport(res);
    } catch (err: any) {
      setError(err?.message || 'Integrity verification failed.');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            INSTITUTIONAL INTEGRITY SYSTEM
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp
                  status={report ? (report.mismatchedVotes === 0 ? 'verified' : 'closed') : 'pending'}
                  label={report ? (report.mismatchedVotes === 0 ? 'INTEGRITY VERIFIED' : 'MISMATCH DETECTED') : 'AWAITING CHECK'}
                  size="sm"
                />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // SHA-256 PAYLOAD RE-HASH AUDIT
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                INSTITUTIONAL INTEGRITY SYSTEM
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Recomputes SHA-256 hashes over every stored encrypted ballot payload on the server and compares them against recorded vote commitment hashes.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton
                variant="primary"
                size="md"
                onClick={handleVerifyIntegrity}
                disabled={verifying}
              >
                <RefreshCw className={`w-4 h-4 mr-1.5 ${verifying ? 'animate-spin' : ''}`} />
                {verifying ? 'VERIFYING VOTES...' : 'Run Integrity Verification'}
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
          <CivicCard headerPrefix="// SCANNED" title="CHECKED VOTES" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {report ? report.checkedVotes.toLocaleString() : '—'}
            </div>
          </CivicCard>

          <CivicCard headerPrefix="// MATCHED" title="VERIFIED VOTES" shadow="default">
            <div className="text-3xl font-display font-extrabold text-emerald-800 my-1">
              {report ? report.verifiedVotes.toLocaleString() : '—'}
            </div>
          </CivicCard>

          <CivicCard headerPrefix="// ANOMALIES" title="MISMATCHED VOTES" shadow="default">
            <div className={`text-3xl font-display font-extrabold my-1 ${report && report.mismatchedVotes > 0 ? 'text-red-700' : 'text-ink'}`}>
              {report ? report.mismatchedVotes.toLocaleString() : '—'}
            </div>
          </CivicCard>

          <CivicCard headerPrefix="// SCORE" title="INTEGRITY RATE" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {report ? `${report.integrityRate}%` : '—'}
            </div>
          </CivicCard>
        </div>

        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          {report ? (
            <>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-ink shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-display font-bold text-sm uppercase text-ink">
                    {report.message}
                  </div>
                  <div className="font-mono text-xs text-ink-secondary">
                    VERIFIED AT: {new Date(report.verifiedAt).toLocaleString()}
                  </div>
                </div>
              </div>

              {report.mismatchedIds && report.mismatchedIds.length > 0 && (
                <div className="border-2 border-red-600 bg-red-50 p-4 space-y-2">
                  <span className="font-mono text-xs font-bold uppercase text-red-900 block">
                    Mismatched Vote IDs (First 20)
                  </span>
                  <div className="font-mono text-xs text-red-900 break-all">
                    {report.mismatchedIds.join(', ')}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
              Click "Run Integrity Verification" to re-hash all stored encrypted ballots against their SHA-256 commitments.
            </div>
          )}
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
