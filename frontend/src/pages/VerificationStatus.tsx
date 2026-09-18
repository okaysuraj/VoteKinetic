import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { CivicCard } from '../components/ui/CivicCard';
import { StatusStamp } from '../components/ui/StatusStamp';
import { ShieldCheck, ArrowRight, CheckCircle2, Key, Hash, FileCheck, Lock } from 'lucide-react';

export const VerificationStatus: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-2xl flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="verified" label="ACCREDITATION CONFIRMED" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">PRECINCT NODE: #04-EAST</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
              VOTER VERIFICATION
            </h1>
            <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
              Your cryptographic keys have been minted and certified against the sovereign electoral roster.
            </p>
          </div>

          {/* Verification Credentials Voucher */}
          <CivicCard
            headerPrefix="// ACCREDITATION RECORD"
            title="OFFICIAL CERTIFICATE"
            shadow="lg"
            className="w-full"
          >
            {/* Top Identity Block */}
            <div className="border-b-2 border-ink pb-6 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-emerald-100 border-2 border-emerald-800 text-emerald-900 flex items-center justify-center shrink-0">
                  <ShieldCheck size={32} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-display font-bold text-xl uppercase text-ink">
                      Active Voter Identity
                    </span>
                    <span className="px-2 py-0.5 bg-ink text-paper font-mono text-[10px] uppercase font-bold">
                      LEVEL 3 TRUST
                    </span>
                  </div>
                  <p className="font-mono text-xs text-ink-muted">
                    STATUS: ACCREDITED // QUORUM ELIGIBLE
                  </p>
                </div>
              </div>

              <div className="p-3 bg-canvas border border-wire-subtle text-left sm:text-right w-full sm:w-auto">
                <span className="font-mono text-[10px] text-ink-muted uppercase tracking-widest block mb-0.5">
                  ASSIGNED VOTER ID
                </span>
                <code className="font-mono font-bold text-sm md:text-base text-ink">
                  VTM-4492-X-2026
                </code>
              </div>
            </div>

            {/* Stepped Verification Proof Checklist */}
            <div className="space-y-3 font-mono text-xs mb-8">
              <div className="p-3 bg-canvas border border-wire-hairline flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={16} className="text-civic-green shrink-0" />
                  <span className="font-bold text-ink">1. Identity & Precinct Matching</span>
                </div>
                <span className="text-emerald-700 font-bold">[CONFIRMED]</span>
              </div>

              <div className="p-3 bg-canvas border border-wire-hairline flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={16} className="text-civic-green shrink-0" />
                  <span className="font-bold text-ink">2. Asymmetric Key Pair Minting</span>
                </div>
                <span className="text-emerald-700 font-bold">[ED25519-OK]</span>
              </div>

              <div className="p-3 bg-canvas border border-wire-hairline flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={16} className="text-civic-green shrink-0" />
                  <span className="font-bold text-ink">3. Ledger Inclusion & Quorum Seal</span>
                </div>
                <span className="text-emerald-700 font-bold">[BLOCK #14,892,105]</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t-2 border-ink">
              <BrutalistButton
                variant="civic"
                size="lg"
                className="flex-1"
                onClick={() => navigate('/dashboard')}
                iconRight={<ArrowRight size={18} />}
              >
                PROCEED TO VOTER DASHBOARD
              </BrutalistButton>

              <BrutalistButton
                variant="secondary"
                size="lg"
                onClick={() => navigate('/voter/elections')}
              >
                VIEW OPEN BALLOTS
              </BrutalistButton>
            </div>
          </CivicCard>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
