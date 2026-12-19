import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { voteApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, CheckCircle2, AlertTriangle, Search } from 'lucide-react';

export const VoteLifecycleTraceAnonymous: React.FC = () => {
  const navigate = useNavigate();
  const [receiptHash, setReceiptHash] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const handleTrace = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = receiptHash.trim().toLowerCase();
    if (!cleaned) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await voteApi.verifyReceipt(cleaned);
      setResult(res);
    } catch (err: any) {
      setError(err?.error || err?.message || 'Receipt lookup failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="verified" label="ANONYMOUS TRACE" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">GET /API/VOTE/VERIFY</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            BALLOT LIFECYCLE TRACE
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Enter a 64-character SHA-256 ballot receipt hash to inspect its live database recording status and integrity check without exposing identity.
          </p>
        </div>

        <CivicCard headerPrefix="// TRACE LOOKUP" title="QUERY BY RECEIPT HASH" shadow="lg">
          <form className="space-y-4" onSubmit={handleTrace}>
            <BrutalistInput
              label="SHA-256 Receipt Hash (64 hex chars)"
              placeholder="Paste your 64-character receipt hash"
              value={receiptHash}
              onChange={(e) => setReceiptHash(e.target.value)}
            />
            <BrutalistButton
              type="submit"
              variant="civic"
              size="md"
              fullWidth
              isLoading={loading}
              disabled={loading || !receiptHash.trim()}
              iconLeft={<Search size={16} />}
            >
              {loading ? 'VERIFYING...' : 'TRACE ANONYMOUS RECEIPT'}
            </BrutalistButton>

            {error && (
              <div className="p-3 bg-red-50 border-2 border-civic-red text-civic-red font-mono text-xs font-bold flex items-start gap-2">
                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
          </form>
        </CivicCard>

        {result && result.found && (
          <div className="space-y-4">
            <CivicCard headerPrefix="// STAGE 01" title="ELECTION CONTEXT" shadow="md">
              <div className="font-mono text-xs space-y-2">
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">ELECTION:</span>
                  <span className="font-bold text-ink text-right">{result.electionTitle || result.electionId}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">ELECTION ID:</span>
                  <span className="font-bold text-ink break-all text-right">{result.electionId}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">STATUS:</span>
                  <span className="font-bold text-ink">{result.electionStatus}</span>
                </div>
              </div>
            </CivicCard>

            <CivicCard headerPrefix="// STAGE 02" title="RECORDED RECEIPT DIGEST" shadow="md">
              <div className="space-y-3">
                <div className="p-3 bg-canvas border border-wire-subtle font-mono text-xs break-all text-ink">
                  {result.receiptHash}
                </div>
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-ink-muted">SUBMITTED AT (UTC):</span>
                  <span className="font-bold text-ink">
                    {result.submittedAt ? new Date(result.submittedAt).toLocaleString('en-GB', { timeZone: 'UTC', hour12: false }) : '—'}
                  </span>
                </div>
              </div>
            </CivicCard>

            <CivicCard headerPrefix="// STAGE 03" title="INTEGRITY RE-COMPUTATION" shadow="md">
              <div
                className={`p-3 border-2 font-mono text-xs flex items-center gap-2 ${
                  result.integrityVerified
                    ? 'bg-emerald-50 border-emerald-800 text-emerald-900'
                    : 'bg-red-50 border-civic-red text-civic-red'
                }`}
              >
                {result.integrityVerified ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                <span className="font-bold">
                  {result.integrityVerified
                    ? 'VERIFIED: SHA-256 of stored ciphertext matches the receipt hash.'
                    : 'MISMATCH: Stored ciphertext digest does not match the receipt hash.'}
                </span>
              </div>
            </CivicCard>
          </div>
        )}

        {result && !result.found && (
          <CivicCard headerPrefix="// RESULT" title="RECEIPT NOT FOUND" shadow="md">
            <div className="p-3 bg-amber-50 border-2 border-amber-700 font-mono text-xs text-amber-950">
              {result.message || 'No recorded ballot matched this receipt hash.'}
            </div>
          </CivicCard>
        )}

        <div className="pt-2">
          <BrutalistButton
            variant="outline"
            size="md"
            fullWidth
            onClick={() => navigate('/dashboard')}
            iconLeft={<ArrowLeft size={16} />}
          >
            RETURN TO DASHBOARD
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
