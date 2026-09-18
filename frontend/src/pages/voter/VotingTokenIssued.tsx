import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Key, Copy, Check, ArrowRight, ShieldCheck, Clock, Lock } from 'lucide-react';

export const VotingTokenIssued: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const tokenHash = '0x7F4A-B92D-8E11-F6C4-90A2-E35C-44B1';

  const handleCopy = () => {
    navigator.clipboard.writeText(tokenHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow flex flex-col items-center justify-center px-4 py-10 md:py-16">
        <div className="max-w-xl w-full flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="verified" label="SESSION TOKEN ACTIVE" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">PRECINCT NODE #04</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
              VOTING TOKEN ISSUED
            </h1>
            <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
              Your cryptographic identity has been verified. A single-use, blinded session token has been authorized for this ballot docket.
            </p>
          </div>

          {/* Token Container Card */}
          <CivicCard
            headerPrefix="// TOKEN RECORD"
            title="EPHEMERAL BALLOT TOKEN"
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-6">
              {/* Status Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b-2 border-ink pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-paper border-2 border-ink flex items-center justify-center text-ink">
                    <Key size={20} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-ink-muted uppercase tracking-wider block">
                      CREDENTIAL STATUS
                    </span>
                    <span className="font-display font-bold text-sm uppercase text-ink">
                      Active Blinded Identity
                    </span>
                  </div>
                </div>
                <div className="sm:text-right flex items-center gap-2">
                  <Clock size={16} className="text-ink-muted" />
                  <div>
                    <span className="font-mono text-[10px] text-ink-muted uppercase tracking-wider block">
                      VALIDITY WINDOW
                    </span>
                    <span className="font-mono text-sm font-bold text-ink">
                      14:59:42 REMAINING
                    </span>
                  </div>
                </div>
              </div>

              {/* Active Session Token Box */}
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-ink uppercase tracking-wider block">
                  CRYPTOGRAPHIC SESSION TOKEN (SHA-256)
                </span>
                <div className="p-4 bg-canvas border-2 border-ink flex items-center justify-between gap-3">
                  <code className="font-mono text-xs md:text-sm font-bold text-ink tracking-wider break-all">
                    {tokenHash}
                  </code>
                  <button
                    onClick={handleCopy}
                    className="p-2 border-2 border-ink bg-paper hover:bg-neutral-100 active:translate-x-[1px] active:translate-y-[1px] transition-all shrink-0 flex items-center gap-1.5 font-mono text-xs font-bold"
                    title="Copy token"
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

              {/* Security Attestation Notice */}
              <div className="p-3.5 bg-canvas border border-wire-subtle text-xs font-mono text-ink-secondary flex items-start gap-2.5 leading-relaxed">
                <ShieldCheck size={16} className="text-civic-blue shrink-0 mt-0.5" />
                <span>
                  This token uncouples your voter identity from your cast ballot selections via a zero-knowledge blinding factor.
                </span>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <BrutalistButton
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => navigate(id ? `/voter/ballot/${id}` : '/voter/elections')}
                  icon={<ArrowRight size={18} />}
                >
                  ENTER DIGITAL BALLOT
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
