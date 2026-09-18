import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ShieldAlert, Download, RefreshCw, Cpu } from 'lucide-react';

export const AppUpdateRequired: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="pending" label="PROTOCOL MISMATCH" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">SYSTEM LOCKED</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              UPDATE REQUIRED
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Consensus protocol version 2.5.0 is mandated to ensure zero-knowledge cryptographic ballot verification.
            </p>
          </div>

          {/* Civic Card */}
          <CivicCard
            headerPrefix="// RUNTIME COMPLIANCE"
            title="SECURITY SPECIFICATION CHECK"
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-6">
              <div className="border-b-2 border-ink pb-5 flex items-start gap-4">
                <div className="w-12 h-12 border-2 border-ink bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                  <Cpu size={24} />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display font-bold text-lg uppercase text-ink">
                    Enclave Upgrade Mandate
                  </h2>
                  <p className="font-mono text-xs text-ink-muted">
                    ACTIVE: 2.4.1 // MINIMUM: 2.5.0-FIPS
                  </p>
                </div>
              </div>

              {/* Version Comparison Box */}
              <div className="p-4 bg-canvas border-2 border-ink font-mono text-xs space-y-2">
                <div className="flex justify-between border-b border-wire-subtle pb-1.5">
                  <span className="text-ink-muted">INSTALLED CLIENT:</span>
                  <span className="font-bold text-civic-red">v2.4.1 (DEPRECATED)</span>
                </div>
                <div className="flex justify-between border-b border-wire-subtle pb-1.5">
                  <span className="text-ink-muted">REQUIRED LEDGER:</span>
                  <span className="font-bold text-emerald-700">v2.5.0 (BLS12-381)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">SECURITY LEVEL:</span>
                  <span className="font-bold text-ink">POST-QUANTUM ROUND 4</span>
                </div>
              </div>

              <div className="p-3.5 bg-canvas border border-wire-subtle text-xs font-mono text-ink-secondary leading-relaxed flex items-start gap-2.5">
                <ShieldAlert size={16} className="text-civic-blue shrink-0 mt-0.5" />
                <span>
                  Ballot submissions made with outdated protocol binaries cannot be validated by sovereign audit nodes.
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => alert('Initiating secure package update via signed cryptographic CDN...')}
                  icon={<Download size={16} />}
                >
                  DOWNLOAD VOTEKINETIC CORE 2.5.0
                </BrutalistButton>
                <BrutalistButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => window.location.reload()}
                  icon={<RefreshCw size={16} />}
                >
                  RECHECK CLIENT INTEGRITY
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
