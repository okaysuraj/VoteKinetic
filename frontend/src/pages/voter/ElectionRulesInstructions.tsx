import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Scale, ShieldCheck, Lock, Receipt, ArrowRight, CheckSquare, Square } from 'lucide-react';

export const ElectionRulesInstructions: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Step Indicator Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2">
            <span className="bg-ink text-paper font-mono text-xs font-bold px-2 py-0.5">
              LEGAL MANDATE
            </span>
            <span className="font-mono text-xs text-ink-muted uppercase">
              ELECTORAL STATUTE 14-C
            </span>
          </div>
          <StatusStamp status="live" label="BALLOT ACCESS OPEN" size="sm" />
        </div>

        {/* Header Title Banner */}
        <div className="text-left space-y-2">
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            VOTING RULES & PROTOCOLS
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Review the sovereign ballot instructions and cryptographic integrity guarantees governing this electoral session.
          </p>
        </div>

        {/* Protocols Card */}
        <CivicCard
          headerPrefix="// STATUTORY COVENANT"
          title="ELECTORAL CODE OF COMPLIANCE"
          shadow="lg"
          className="w-full"
        >
          <div className="space-y-6">
            {/* Clause 1 */}
            <div className="p-4 bg-canvas border-2 border-ink space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-emerald-700 shrink-0" />
                <h3 className="font-display font-bold text-sm uppercase text-ink">
                  01. Single Identity & Quorum Enforcement
                </h3>
              </div>
              <p className="font-sans text-xs text-ink-secondary leading-relaxed pl-6">
                Each citizen token can only commit one verifiable ballot. Multiple vote submissions from the same cryptographic keypair are mathematically rejected at the consensus layer.
              </p>
            </div>

            {/* Clause 2 */}
            <div className="p-4 bg-canvas border-2 border-ink space-y-2">
              <div className="flex items-center gap-2">
                <Lock size={18} className="text-civic-blue shrink-0" />
                <h3 className="font-display font-bold text-sm uppercase text-ink">
                  02. Client-Side Cryptographic Blinding
                </h3>
              </div>
              <p className="font-sans text-xs text-ink-secondary leading-relaxed pl-6">
                Ballot choices are encrypted and zero-knowledge blinded within your browser memory before transit. Election authorities and network observers can never correlate your identity to your selected vote.
              </p>
            </div>

            {/* Clause 3 */}
            <div className="p-4 bg-canvas border-2 border-ink space-y-2">
              <div className="flex items-center gap-2">
                <Receipt size={18} className="text-ink shrink-0" />
                <h3 className="font-display font-bold text-sm uppercase text-ink">
                  03. Cryptographic Receipt & Universal Audit
                </h3>
              </div>
              <p className="font-sans text-xs text-ink-secondary leading-relaxed pl-6">
                Upon final submission, you will receive a perforated cryptographic receipt voucher bearing an immutable SHA-256 Merkle leaf. Retain this hash to independently verify inclusion in the public tally.
              </p>
            </div>

            {/* Declaration Checkbox */}
            <div
              onClick={() => setAgreed(!agreed)}
              className="p-4 bg-paper border-2 border-ink cursor-pointer hover:bg-neutral-50 transition-colors flex items-start gap-3 select-none"
            >
              <div className="mt-0.5 text-ink">
                {agreed ? (
                  <CheckSquare size={20} className="text-ink" />
                ) : (
                  <Square size={20} className="text-ink-muted" />
                )}
              </div>
              <div className="space-y-1">
                <span className="font-mono text-xs font-bold uppercase tracking-wider block text-ink">
                  LEGAL CITIZEN DECLARATION
                </span>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  I solemnly attest under penalty of electoral statute that I am the verified accredited citizen associated with this hardware enclave, and I agree to all election protocols.
                </p>
              </div>
            </div>

            {/* Continue Action */}
            <div className="pt-2">
              <BrutalistButton
                variant="primary"
                size="lg"
                fullWidth
                disabled={!agreed}
                onClick={() => navigate(id ? `/voter/ballot/${id}` : '/voter/elections')}
                icon={<ArrowRight size={18} />}
              >
                PROCEED TO BALLOT SELECTION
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
