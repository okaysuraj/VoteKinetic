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
import { CheckCircle2, AlertTriangle, ArrowLeft, Lock } from 'lucide-react';

interface VerificationResult {
  found: boolean;
  receiptHash: string;
  electionId?: string;
  electionTitle?: string;
  electionStatus?: string;
  submittedAt?: string;
  integrityVerified?: boolean;
  message?: string;
}

export const ResultVerificationInfo: React.FC = () => {
  const navigate = useNavigate();
  const [receiptCode, setReceiptCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = receiptCode.trim().toLowerCase();
    if (!cleaned) return;
    setIsVerifying(true);
    setResult(null);
    setError(null);
    try {
      const res = await voteApi.verifyReceipt(cleaned);
      setResult(res);
    } catch (err: any) {
      setError(err?.error || err?.message || 'Unable to verify this receipt hash.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-6xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-8">
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="verified" label="ANONYMOUS RECEIPT LOOKUP" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">SHA-256 VERIFICATION</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            VERIFY YOUR BALLOT RECEIPT
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed max-w-3xl">
            Paste your 64-character SHA-256 receipt hash to confirm anonymously that your encrypted ballot is stored in the database and that its stored hash matches its ciphertext.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Verifier Form */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <CivicCard headerPrefix="// RECEIPT VERIFIER" title="LOOKUP BY SHA-256 HASH" shadow="lg">
              <form className="space-y-4" onSubmit={handleVerify}>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  Enter the exact 64-character hex digest returned when your ballot was submitted. This lookup requires no login and reveals no voter identity or choice.
                </p>

                <BrutalistInput
                  label="64-Character SHA-256 Receipt Hash"
                  placeholder="e.g. a3f9c0..."
                  value={receiptCode}
                  onChange={(e) => setReceiptCode(e.target.value)}
                />

                <BrutalistButton
                  type="submit"
                  variant="civic"
                  size="md"
                  fullWidth
                  disabled={isVerifying || !receiptCode.trim()}
                  isLoading={isVerifying}
                  iconLeft={<CheckCircle2 size={16} />}
                >
                  {isVerifying ? 'CHECKING LEDGER...' : 'VERIFY RECEIPT HASH'}
                </BrutalistButton>

                {error && (
                  <div className="p-3 bg-red-50 border-2 border-civic-red font-mono text-xs text-civic-red font-bold flex items-start gap-2">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {result && result.found && (
                  <div className="p-4 bg-emerald-50 border-2 border-emerald-800 font-mono text-xs text-emerald-950 space-y-2">
                    <div className="flex items-center gap-2 font-bold uppercase text-emerald-800">
                      <CheckCircle2 size={16} />
                      <span>BALLOT RECORDED &amp; {result.integrityVerified ? 'HASH VERIFIED' : 'CHECK FAILED'}</span>
                    </div>
                    <div className="space-y-1 text-[11px] break-all">
                      <div><strong>ELECTION:</strong> {result.electionTitle || result.electionId}</div>
                      <div><strong>STATUS:</strong> {result.electionStatus || '—'}</div>
                      <div>
                        <strong>SUBMITTED:</strong>{' '}
                        {result.submittedAt ? new Date(result.submittedAt).toLocaleString('en-GB', { timeZone: 'UTC', hour12: false }) + ' UTC' : '—'}
                      </div>
                      <div><strong>DIGEST:</strong> {result.receiptHash}</div>
                    </div>
                  </div>
                )}

                {result && !result.found && (
                  <div className="p-3 bg-amber-50 border-2 border-amber-700 font-mono text-xs text-amber-950">
                    {result.message || 'No recorded ballot matched this receipt hash.'}
                  </div>
                )}
              </form>
            </CivicCard>

            <div className="p-5 bg-paper border-2 border-ink shadow-brutal space-y-2">
              <div className="flex items-center gap-2">
                <Lock size={18} className="text-ink" />
                <h3 className="font-display font-bold text-sm uppercase text-ink">
                  Identity Unlinkability
                </h3>
              </div>
              <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                The encrypted ballot table stores only the election ID, RSA-2048 ciphertext, SHA-256 hash, and timestamp—never your user ID or email.
              </p>
            </div>
          </div>

          {/* Honest Protocol Architecture */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <CivicCard headerPrefix="// HOW IT WORKS" title="VERIFICATION PROTOCOL" shadow="lg">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                    <h4 className="font-display font-bold text-sm uppercase text-ink">
                      RSA-2048 Client Encryption
                    </h4>
                    <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                      Your selection is encrypted inside your browser using the election&apos;s public key before being transmitted to the API.
                    </p>
                  </div>
                  <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                    <h4 className="font-display font-bold text-sm uppercase text-ink">
                      SHA-256 Ciphertext Digest
                    </h4>
                    <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                      When accepted, the server computes the SHA-256 digest of your encrypted ballot payload and returns it once as your receipt.
                    </p>
                  </div>
                </div>

                <div className="space-y-2 border-t-2 border-ink pt-4 font-mono text-xs">
                  <div className="p-3 bg-canvas border border-wire-subtle flex items-center gap-3">
                    <span className="w-6 h-6 border border-ink bg-paper flex items-center justify-center font-bold shrink-0">1</span>
                    <div>
                      <span className="font-bold text-ink block">ELIGIBILITY TOKEN:</span>
                      <span className="text-ink-secondary">Authenticated request issues a single-use random voting token.</span>
                    </div>
                  </div>
                  <div className="p-3 bg-canvas border border-wire-subtle flex items-center gap-3">
                    <span className="w-6 h-6 border border-ink bg-paper flex items-center justify-center font-bold shrink-0">2</span>
                    <div>
                      <span className="font-bold text-ink block">ANONYMOUS SUBMISSION:</span>
                      <span className="text-ink-secondary">Ciphertext is submitted with the token and no Authorization header.</span>
                    </div>
                  </div>
                  <div className="p-3 bg-canvas border border-wire-subtle flex items-center gap-3">
                    <span className="w-6 h-6 border border-ink bg-paper flex items-center justify-center font-bold shrink-0">3</span>
                    <div>
                      <span className="font-bold text-ink block">ATOMIC RECORDING:</span>
                      <span className="text-ink-secondary">Token is burned, eligibility is marked voted, and ciphertext is stored.</span>
                    </div>
                  </div>
                  <div className="p-3 bg-ink text-paper border border-ink flex items-center gap-3">
                    <span className="w-6 h-6 border border-paper bg-white text-ink flex items-center justify-center font-bold shrink-0">4</span>
                    <div>
                      <span className="font-bold text-paper block">LIVE RECEIPT RE-HASH:</span>
                      <span className="text-zinc-300">Lookup recomputes SHA-256 over the stored ciphertext to confirm integrity.</span>
                    </div>
                  </div>
                </div>
              </div>
            </CivicCard>
          </div>
        </div>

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
