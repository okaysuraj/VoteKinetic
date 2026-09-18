import React, { useState } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CheckCircle2, Receipt, Copy, Check, ArrowRight, LayoutDashboard, ShieldCheck } from 'lucide-react';

export const VoteSubmittedSuccess: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);

  const receiptId = location.state?.receiptId || 'VK-7729-BX-104';
  const electionId = id || 'elec-2026-01';

  const handleCopy = () => {
    navigator.clipboard.writeText(receiptId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-10 md:py-16">
        <div className="max-w-xl w-full flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="verified" label="VOTE COMMITTED" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">LEDGER HEIGHT #84,912</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
              BALLOT RECORDED
            </h1>
            <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
              Your blinded vote token has been successfully validated, sealed with zero-knowledge proofs, and appended to the immutable public ledger.
            </p>
          </div>

          {/* Civic Card */}
          <CivicCard
            headerPrefix="// COMMITMENT RECEIPT"
            title="OFFICIAL CONFIRMATION SLIP"
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-6">
              <div className="border-b-2 border-ink pb-5 flex items-start gap-4">
                <div className="w-14 h-14 border-2 border-emerald-800 bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={32} strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl uppercase text-ink">
                    Proof Anchored on Blockchain
                  </h2>
                  <p className="font-mono text-xs text-ink-muted">
                    RECORDED AT: {new Date().toLocaleTimeString()} // PRECINCT: DIST-04
                  </p>
                </div>
              </div>

              {/* Receipt Code Box */}
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-ink uppercase tracking-wider block">
                  CRYPTOGRAPHIC RECEIPT IDENTIFIER
                </span>
                <div className="p-4 bg-canvas border-2 border-ink flex items-center justify-between gap-3">
                  <code className="font-mono text-xs md:text-sm font-bold text-ink tracking-wider break-all">
                    {receiptId}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="p-2 border-2 border-ink bg-paper hover:bg-neutral-100 active:translate-x-[1px] active:translate-y-[1px] transition-all shrink-0 flex items-center gap-1.5 font-mono text-xs font-bold"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-emerald-700" />
                        <span className="text-emerald-700">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-3.5 bg-canvas border border-wire-subtle text-xs font-mono text-ink-secondary leading-relaxed flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-civic-blue shrink-0 mt-0.5" />
                <span>
                  Retain your receipt serial to independently verify that your ballot is counted accurately during the post-election cryptographic audit.
                </span>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <BrutalistButton
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => navigate(`/voter/receipt/${electionId}`, { state: { receiptId } })}
                  icon={<Receipt size={18} />}
                >
                  INSPECT PHYSICAL CRYPTOGRAPHIC VOUCHER
                </BrutalistButton>
                <BrutalistButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => navigate('/dashboard')}
                  icon={<LayoutDashboard size={16} />}
                >
                  RETURN TO ELECTOR DASHBOARD
                </BrutalistButton>
              </div>
            </div>
          </CivicCard>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
