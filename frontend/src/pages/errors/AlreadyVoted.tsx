import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CheckCircle2, Receipt, ArrowLeft, ShieldCheck, Lock } from 'lucide-react';

export const AlreadyVoted: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const electionId = id || 'elec-2026-01';

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="verified" label="BALLOT ANCHORED" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">LEDGER STATE: COMMITTED</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              BALLOT ALREADY CAST
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Your cryptographic vote commitment has already been signed and committed into the sovereign Merkle tree.
            </p>
          </div>

          {/* Civic Card */}
          <CivicCard
            headerPrefix="// PARTICIPATION RECORD"
            title="DUPLICATE VOTE SAFEGUARD"
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-6">
              <div className="border-b-2 border-ink pb-5 flex items-start gap-4">
                <div className="w-12 h-12 border-2 border-ink bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={28} strokeWidth={2.5} />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display font-bold text-lg uppercase text-ink">
                    Single Vote Rule Enforced
                  </h2>
                  <p className="font-mono text-xs text-ink-muted">
                    BLOCK HEIGHT: #84,912 // QUORUM CONFIRMED
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-canvas border border-wire-subtle text-xs font-mono text-ink-secondary leading-relaxed flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-civic-blue shrink-0 mt-0.5" />
                <span>
                  Democratic consensus protocols strictly mandate one elector, one ballot. Your proof cannot be amended, overwritten, or re-cast.
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => navigate(`/voter/receipt/${electionId}`)}
                  icon={<Receipt size={16} />}
                >
                  VIEW CRYPTOGRAPHIC RECEIPT
                </BrutalistButton>
                <BrutalistButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => navigate('/dashboard')}
                  icon={<ArrowLeft size={16} />}
                >
                  RETURN TO DASHBOARD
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
