import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { RefreshCw, Wrench, ArrowLeft, ShieldCheck, Activity } from 'lucide-react';

export const SystemMaintenance: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="pending" label="CONSENSUS UPGRADE" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">WINDOW: 15:30 - 16:00 UTC</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              MAINTENANCE WINDOW
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Consensus validator nodes are executing scheduled zero-knowledge cryptographic key rollover and Merkle tree compaction.
            </p>
          </div>

          {/* Civic Card */}
          <CivicCard
            headerPrefix="// NODE SYNCHRONIZATION"
            title="INFRASTRUCTURE STATUS"
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-6">
              <div className="border-b-2 border-ink pb-5 flex items-start gap-4">
                <div className="w-12 h-12 border-2 border-ink bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                  <Wrench size={24} />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display font-bold text-lg uppercase text-ink">
                    Ledger Compaction Active
                  </h2>
                  <p className="font-mono text-xs text-ink-muted">
                    NODES: 12/16 SYNCHRONIZING // RESUMPTION: 16:00 UTC
                  </p>
                </div>
              </div>

              {/* Telemetry Status Box */}
              <div className="p-4 bg-canvas border-2 border-ink font-mono text-xs space-y-2">
                <div className="flex justify-between border-b border-wire-subtle pb-1.5">
                  <span className="text-ink-muted">KEY EXCHANGE:</span>
                  <span className="font-bold text-ink">BLS12-381 ITERATION 4</span>
                </div>
                <div className="flex justify-between border-b border-wire-subtle pb-1.5">
                  <span className="text-ink-muted">NODE CONSENSUS:</span>
                  <span className="font-bold text-amber-700">75% SYNCED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">DATA INTEGRITY:</span>
                  <span className="font-bold text-emerald-700">100% PRESERVED</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => window.location.reload()}
                  icon={<RefreshCw size={16} />}
                >
                  RECHECK VALIDATOR STATUS
                </BrutalistButton>
                <BrutalistButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => navigate('/')}
                  icon={<ArrowLeft size={16} />}
                >
                  RETURN TO PUBLIC PORTAL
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
