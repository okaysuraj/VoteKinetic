import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Key, FileCode, Layers, ShieldCheck, ArrowLeft, CheckCircle2, Hash } from 'lucide-react';

export const VoteLifecycleTraceAnonymous: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Header Title Banner */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="verified" label="MERKLE AUDIT TRAIL" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">BLOCK HEIGHT #14,892,104</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            BALLOT LIFECYCLE TRACE
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Follow the cryptographic lifecycle of your anonymized ballot from client blinding to consensus ledger anchorage.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="space-y-4">
          {/* Milestone 01 */}
          <CivicCard
            headerPrefix="// MILESTONE 01"
            title="EPHEMERAL TOKEN EMISSION"
            shadow="md"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-wire-subtle pb-2 font-mono text-xs">
                <span className="font-bold text-ink">ZERO-KNOWLEDGE BLINDED TOKEN</span>
                <span className="text-ink-muted">TIMESTAMP: 12:04:22.108 UTC</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-ink-muted uppercase block mb-1">
                  DERIVED PUBLIC KEY HASH
                </span>
                <div className="p-3 bg-canvas border border-wire-subtle font-mono text-xs break-all text-ink">
                  0x7f4e92a83311c1d8c9a832e9f8812c3319088122bb11394852e9f82d...
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 bg-emerald-100 p-2 border border-emerald-800">
                <CheckCircle2 size={14} />
                <span>UNLINKED FROM VOTER GOVERNMENT ID VIA PEDERSEN COMMITMENT</span>
              </div>
            </div>
          </CivicCard>

          {/* Milestone 02 */}
          <CivicCard
            headerPrefix="// MILESTONE 02"
            title="ENCLAVE PAYLOAD ATTESTATION"
            shadow="md"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-wire-subtle pb-2 font-mono text-xs">
                <span className="font-bold text-ink">ED25519 PRIVATE KEY SIGNATURE</span>
                <span className="text-ink-muted">TIMESTAMP: 12:04:22.492 UTC</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-ink-muted uppercase block mb-1">
                  ENCRYPTED PAYLOAD HASH (SHA-3 / 256-BIT)
                </span>
                <div className="p-3 bg-canvas border border-wire-subtle font-mono text-xs break-all text-ink">
                  4f9823e20938475f20938475f20938475f20938475f20938475f20938475f2093...
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 bg-emerald-100 p-2 border border-emerald-800">
                <CheckCircle2 size={14} />
                <span>HARDWARE-LEVEL CRYPTOGRAPHIC CERTIFICATE VALIDATED</span>
              </div>
            </div>
          </CivicCard>

          {/* Milestone 03 */}
          <CivicCard
            headerPrefix="// MILESTONE 03"
            title="CONSENSUS MERKLE LEAF INSERTION"
            shadow="md"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-wire-subtle pb-2 font-mono text-xs">
                <span className="font-bold text-ink">DISTRIBUTED LEDGER FINALITY</span>
                <span className="text-ink-muted">TIMESTAMP: 12:04:23.014 UTC</span>
              </div>
              <div className="p-3 bg-canvas border-2 border-ink font-mono text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-ink-muted">BLOCK NUMBER:</span>
                  <span className="font-bold text-ink">#14,892,104</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">VALIDATING PEERS:</span>
                  <span className="font-bold text-emerald-700">18/18 UNANIMOUS CONSENSUS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">PROOF TYPE:</span>
                  <span className="font-bold text-ink">GROTH16 ZERO-KNOWLEDGE SNARK</span>
                </div>
              </div>
            </div>
          </CivicCard>
        </div>

        <div className="pt-2">
          <BrutalistButton
            variant="outline"
            size="md"
            fullWidth
            onClick={() => navigate('/dashboard')}
            icon={<ArrowLeft size={16} />}
          >
            RETURN TO ELECTOR DASHBOARD
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
