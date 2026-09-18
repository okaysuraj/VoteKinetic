import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { AlertTriangle, ShieldCheck, Lock, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

export const VoteConfirmationWarning: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      navigate(id ? `/voter/vote-success/${id}` : '/voter/vote-success/elec-2026-01');
    }, 1200);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-10 md:py-16">
        <div className="max-w-xl w-full flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="closed" label="FINAL SAFEGUARD" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">PROTOCOL SEC-COMMIT</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
              CONFIRM FINAL BALLOT
            </h1>
            <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
              You are about to cryptographically sign and broadcast your ballot to the sovereign validation nodes.
            </p>
          </div>

          {/* Civic Card */}
          <CivicCard
            headerPrefix="// IRREVERSIBLE COMMITMENT"
            title="SOVEREIGN BALLOT BROADCAST"
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-6">
              <div className="border-b-2 border-ink pb-5 flex items-start gap-4">
                <div className="w-12 h-12 border-2 border-ink bg-red-100 text-red-900 flex items-center justify-center shrink-0">
                  <AlertTriangle size={26} />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display font-bold text-lg uppercase text-ink">
                    Irreversible Write Action
                  </h2>
                  <p className="font-mono text-xs text-ink-muted">
                    DOCKET ID: #{id || 'ELEC-2026-01'} // IMMUTABLE MERKLE INSERTION
                  </p>
                </div>
              </div>

              {/* Security Attestation Checklist */}
              <div className="p-4 bg-canvas border-2 border-ink font-mono text-xs space-y-2.5">
                <div className="flex items-center gap-2 text-ink">
                  <CheckCircle2 size={14} className="text-emerald-700 shrink-0" />
                  <span>[OK] ZERO-KNOWLEDGE CLIENT BLINDING ATTACHED</span>
                </div>
                <div className="flex items-center gap-2 text-ink">
                  <CheckCircle2 size={14} className="text-emerald-700 shrink-0" />
                  <span>[OK] ED25519 PRIVATE KEY ENCLAVE SIGNATURE APPLIED</span>
                </div>
                <div className="flex items-center gap-2 text-civic-red font-bold">
                  <AlertTriangle size={14} className="shrink-0" />
                  <span>[WARNING] ONCE COMMITTED, BALLOT CANNOT BE REVOKED</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-2">
                <BrutalistButton
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  isLoading={isSubmitting}
                  icon={<Send size={16} />}
                >
                  {isSubmitting ? 'COMMITTING TO DISTRIBUTED LEDGER...' : 'CONFIRM & COMMIT OFFICIAL BALLOT'}
                </BrutalistButton>
                <BrutalistButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => navigate(-1)}
                  disabled={isSubmitting}
                  icon={<ArrowLeft size={16} />}
                >
                  RETURN TO EDIT BALLOT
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
