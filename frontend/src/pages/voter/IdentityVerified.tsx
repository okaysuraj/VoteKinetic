import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ShieldCheck, ArrowRight, CheckCircle2, Lock, FileCheck } from 'lucide-react';

export const IdentityVerified: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-xl mx-auto px-4 md:px-8 py-12 md:py-16 w-full flex-grow flex flex-col gap-6">
        {/* Step Indicator Header */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-civic-green text-paper px-2.5 py-1 font-bold">
              VERIFIED
            </span>
            <span className="font-bold text-ink uppercase">
              ELECTOR SESSION ACCREDITED
            </span>
          </div>
          <StatusStamp status="verified" label="LEVEL 3 TRUST" size="sm" />
        </div>

        {/* Identity Verified Card */}
        <CivicCard
          headerPrefix="// ACCREDITATION ATTESTATION"
          title="IDENTITY CONFIRMED"
          shadow="lg"
          className="w-full"
        >
          <div className="space-y-6">
            <div className="border-b-2 border-ink pb-6 flex items-start gap-4">
              <div className="w-14 h-14 bg-emerald-100 border-2 border-emerald-800 text-emerald-900 flex items-center justify-center shrink-0">
                <ShieldCheck size={32} />
              </div>
              <div className="space-y-1">
                <h1 className="font-display font-extrabold text-2xl uppercase text-ink">
                  Accreditation Certified
                </h1>
                <p className="font-mono text-xs text-ink-muted">
                  SESSION KEY IDENTIFIER: 0x992B...E4A1
                </p>
              </div>
            </div>

            <p className="font-sans text-xs md:text-sm text-ink-secondary leading-relaxed">
              Your cryptographic identity and precinct membership have been cross-checked against the national electoral roster. You are cleared to open your official encrypted ballot.
            </p>

            {/* Verification Specs */}
            <div className="p-4 bg-canvas border border-wire-subtle font-mono text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-ink-muted uppercase">PRECINCT NODE:</span>
                <span className="font-bold text-ink">#04 MUNICIPAL NORTH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted uppercase">VOTER SERIAL:</span>
                <span className="font-bold text-ink">VK-4492-X</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted uppercase">BLINDING PROTOCOL:</span>
                <span className="text-emerald-700 font-bold">READY (LOCAL HARDWARE)</span>
              </div>
            </div>

            <div className="pt-4 border-t-2 border-ink flex flex-col sm:flex-row gap-3">
              <BrutalistButton
                variant="civic"
                size="lg"
                className="w-full"
                onClick={() => navigate(id ? `/voter/ballot/${id}` : '/voter/elections')}
                iconRight={<ArrowRight size={18} />}
              >
                OPEN OFFICIAL BALLOT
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
