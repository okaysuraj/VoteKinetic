import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../../config/api';
import { voteApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CheckCircle2, AlertTriangle, ArrowLeft, Activity } from 'lucide-react';

interface LiveHealth {
  status: string;
  db: string;
  protocol: string;
  timestamp: string;
}

export const ResultIntegrityVerification: React.FC = () => {
  const navigate = useNavigate();
  const [health, setHealth] = useState<LiveHealth | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [receiptHash, setReceiptHash] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [verifyResult, setVerifyResult] = useState<any>(null);

  const checkHealth = async () => {
    setHealthError(null);
    try {
      const res = await fetch(`${API_URL.replace(/\/api$/, '')}/health`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setHealth(data);
    } catch (err: any) {
      setHealth(null);
      setHealthError(err?.message || 'Backend health check unreachable.');
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 60_000);
    return () => clearInterval(interval);
  }, []);

  const handleVerifyReceipt = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = receiptHash.trim().toLowerCase();
    if (!cleaned) return;
    setVerifying(true);
    setVerifyError(null);
    setVerifyResult(null);
    try {
      const res = await voteApi.verifyReceipt(cleaned);
      setVerifyResult(res);
    } catch (err: any) {
      setVerifyError(err?.error || err?.message || 'Failed to verify receipt hash.');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-5xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp
              status={health?.status === 'ok' ? 'live' : 'pending'}
              label={health?.status === 'ok' ? 'BACKEND ONLINE' : healthError ? 'OFFLINE' : 'CHECKING'}
              size="sm"
            />
            <span className="font-mono text-[11px] text-ink-muted uppercase">LIVE SYSTEM &amp; RECEIPT CHECK</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            INTEGRITY VERIFICATION
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Monitor live backend health and verify any anonymous 64-character SHA-256 ballot receipt directly against stored ciphertext.
          </p>
        </div>

        {/* Live Health Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <CivicCard headerPrefix="// API" title="SERVICE STATUS" shadow="sm">
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-mono font-extrabold text-2xl uppercase text-ink">
                {health ? health.status : healthError ? 'OFFLINE' : 'CHECKING'}
              </span>
              <Activity size={18} className={health?.status === 'ok' ? 'text-emerald-700' : 'text-amber-600'} />
            </div>
          </CivicCard>

          <CivicCard headerPrefix="// DATABASE" title="CONNECTION" shadow="sm">
            <div className="flex items-baseline justify-between mt-1">
              <span className={`font-mono font-extrabold text-2xl uppercase ${health?.db === 'CONNECTED' ? 'text-emerald-700' : 'text-civic-red'}`}>
                {health?.db || (healthError ? 'OFFLINE' : '—')}
              </span>
            </div>
          </CivicCard>

          <CivicCard headerPrefix="// CRYPTOGRAPHY" title="CIPHER SUITE" shadow="sm">
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-mono font-bold text-sm text-ink break-all">
                {health?.protocol || 'RSA-2048/AES-256-GCM'}
              </span>
            </div>
          </CivicCard>
        </div>

        {healthError && (
          <div className="p-3 bg-red-50 border-2 border-civic-red font-mono text-xs text-civic-red font-bold flex items-center gap-2">
            <AlertTriangle size={16} />
            <span>{healthError}</span>
          </div>
        )}

        {/* Anonymous Receipt Verifier */}
        <CivicCard headerPrefix="// RECEIPT CHECK" title="VERIFY BALLOT RECEIPT (SHA-256)" shadow="lg" className="w-full">
          <form className="space-y-4" onSubmit={handleVerifyReceipt}>
            <BrutalistInput
              label="Anonymous Receipt Hash"
              placeholder="Enter 64-character SHA-256 hex digest"
              value={receiptHash}
              onChange={(e) => setReceiptHash(e.target.value)}
            />
            <BrutalistButton
              type="submit"
              variant="civic"
              size="md"
              fullWidth
              isLoading={verifying}
              disabled={verifying || !receiptHash.trim()}
              iconLeft={<CheckCircle2 size={16} />}
            >
              {verifying ? 'VERIFYING...' : 'VERIFY RECEIPT INTEGRITY'}
            </BrutalistButton>

            {verifyError && (
              <div className="p-3 bg-red-50 border-2 border-civic-red font-mono text-xs text-civic-red font-bold flex items-start gap-2">
                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                <span>{verifyError}</span>
              </div>
            )}

            {verifyResult && verifyResult.found && (
              <div className="p-4 bg-emerald-50 border-2 border-emerald-800 font-mono text-xs text-emerald-950 space-y-2">
                <div className="flex items-center gap-2 font-bold uppercase text-emerald-800">
                  <CheckCircle2 size={16} />
                  <span>
                    {verifyResult.integrityVerified
                      ? 'RECEIPT VERIFIED (CIPHERTEXT HASH MATCHES)'
                      : 'INTEGRITY MISMATCH'}
                  </span>
                </div>
                <div className="space-y-1 break-all">
                  <div><strong>ELECTION:</strong> {verifyResult.electionTitle || verifyResult.electionId}</div>
                  <div><strong>STATUS:</strong> {verifyResult.electionStatus}</div>
                  <div>
                    <strong>SUBMITTED (UTC):</strong>{' '}
                    {verifyResult.submittedAt
                      ? new Date(verifyResult.submittedAt).toLocaleString('en-GB', { timeZone: 'UTC', hour12: false })
                      : '—'}
                  </div>
                  <div><strong>HASH:</strong> {verifyResult.receiptHash}</div>
                </div>
              </div>
            )}

            {verifyResult && !verifyResult.found && (
              <div className="p-3 bg-amber-50 border-2 border-amber-700 font-mono text-xs text-amber-950">
                {verifyResult.message || 'No recorded ballot matched this receipt hash.'}
              </div>
            )}
          </form>
        </CivicCard>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <BrutalistButton variant="secondary" size="md" onClick={checkHealth}>
            REFRESH HEALTH CHECK
          </BrutalistButton>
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
