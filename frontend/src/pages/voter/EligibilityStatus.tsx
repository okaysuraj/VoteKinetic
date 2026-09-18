import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Fingerprint, MapPin, ShieldCheck, CheckCircle2, ArrowRight, Lock, Key, RefreshCw } from 'lucide-react';

export const EligibilityStatus: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [isLoading, setIsLoading] = useState(false);

  const handleProceed = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate(id ? `/voter/ballot/${id}` : '/voter/elections');
    }, 1200);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow w-full max-w-3xl mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Verification Stepper Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2">
            <span className="bg-ink text-paper font-mono text-xs font-bold px-2 py-0.5">
              STEP 01 / 03
            </span>
            <span className="font-mono text-xs text-ink-muted uppercase">
              PRE-BALLOT QUORUM VERIFICATION
            </span>
          </div>
          <div className="flex items-center gap-2">
            <StatusStamp status="verified" label="ELIGIBILITY ATTESTED" size="sm" />
          </div>
        </div>

        {/* Title Block */}
        <div className="text-left space-y-2">
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            ELECTOR ELIGIBILITY
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Your cryptographic credentials and residency registration have been evaluated against sovereign ledger criteria for this election cycle.
          </p>
        </div>

        {/* Hero Attestation Card */}
        <CivicCard
          headerPrefix="// DOCKET ELIG-2026"
          title="ELECTOR ELIGIBILITY CERTIFICATE"
          shadow="lg"
          className="w-full"
        >
          <div className="space-y-6">
            <div className="border-b-2 border-ink pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-emerald-100 border-2 border-emerald-800 text-emerald-900 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={34} strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl md:text-2xl uppercase text-ink">
                    ELIGIBLE TO VOTE
                  </h2>
                  <p className="font-mono text-xs text-ink-muted">
                    RECORD KEY: #VK-REC-892410-04 // QUORUM VALIDATED
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs px-3 py-1 bg-ink text-paper font-bold uppercase shrink-0">
                AUTHORIZED
              </span>
            </div>

            {/* Criteria Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Criterion 1: Identity & Keypair */}
              <div className="p-4 bg-canvas border-2 border-ink space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 border border-ink bg-paper flex items-center justify-center text-ink">
                    <Fingerprint size={20} />
                  </div>
                  <span className="font-mono text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 border border-emerald-800 flex items-center gap-1">
                    <CheckCircle2 size={12} /> [VERIFIED]
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm uppercase text-ink">
                    Cryptographic Identity
                  </h3>
                  <p className="font-sans text-xs text-ink-secondary mt-1 leading-relaxed">
                    Ed25519 citizen signing key authenticated against the jurisdiction root certifier.
                  </p>
                </div>
              </div>

              {/* Criterion 2: Precinct & Residency */}
              <div className="p-4 bg-canvas border-2 border-ink space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 border border-ink bg-paper flex items-center justify-center text-ink">
                    <MapPin size={20} />
                  </div>
                  <span className="font-mono text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 border border-emerald-800 flex items-center gap-1">
                    <CheckCircle2 size={12} /> [VERIFIED]
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm uppercase text-ink">
                    Precinct Jurisdiction
                  </h3>
                  <p className="font-sans text-xs text-ink-secondary mt-1 leading-relaxed">
                    Accredited residency match confirmed within District 04 voting roll perimeter.
                  </p>
                </div>
              </div>
            </div>

            {/* Security Guarantee Banner */}
            <div className="p-4 bg-canvas border border-wire-subtle font-mono text-xs text-ink-secondary flex items-start gap-3">
              <Lock size={16} className="text-civic-blue shrink-0 mt-0.5" />
              <span>
                Proceeding will generate an ephemeral zero-knowledge voting token. Your ballot selections remain strictly confidential and cryptographically blinded.
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-2">
              <BrutalistButton
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleProceed}
                disabled={isLoading}
                icon={isLoading ? <RefreshCw className="animate-spin" size={18} /> : <ArrowRight size={18} />}
              >
                {isLoading ? 'GENERATING CRYPTOGRAPHIC TOKEN...' : 'PROCEED TO DIGITAL BALLOT'}
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
