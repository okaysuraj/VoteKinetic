import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { WifiOff, RefreshCw, Lock, ShieldCheck, ArrowLeft, Send } from 'lucide-react';

export const OfflineModeVoteQueue: React.FC = () => {
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);

  const handleCheckConnection = () => {
    setIsChecking(true);
    setSyncStatus(null);
    setTimeout(() => {
      setIsChecking(false);
      setSyncStatus('VALIDATOR HANDSHAKE FAILED: ZERO NETWORK PACKETS DETECTED. ENCRYPTED SPOOL REMAINS ARMORED.');
    }, 1200);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Header Title Banner */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="pending" label="LOCAL ENCRYPTED SPOOL" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">OFFLINE BUFFER</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            OFFLINE BALLOT QUEUE
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            When network nodes are unreachable, your blinded ballots are armored with AES-GCM 256-bit encryption and queued for automated broadcast.
          </p>
        </div>

        {/* Offline Warning Box */}
        <div className="p-4 bg-amber-50 border-2 border-ink flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border-2 border-ink bg-paper flex items-center justify-center text-ink shrink-0">
              <WifiOff size={20} />
            </div>
            <div>
              <h2 className="font-display font-bold text-sm uppercase text-ink">
                Network Transport Unreachable
              </h2>
              <p className="font-sans text-xs text-ink-secondary">
                2 Ballots securely buffered in hardware sandbox. No data leakage possible.
              </p>
            </div>
          </div>
          <BrutalistButton
            variant="primary"
            size="sm"
            onClick={handleCheckConnection}
            disabled={isChecking}
            isLoading={isChecking}
            icon={<RefreshCw size={14} className={isChecking ? 'animate-spin' : ''} />}
            className="w-full sm:w-auto"
          >
            PING PEER NODES
          </BrutalistButton>
        </div>

        {syncStatus && (
          <div className="p-3 bg-canvas border border-wire-subtle font-mono text-xs text-ink-secondary">
            {syncStatus}
          </div>
        )}

        {/* Queued Dockets */}
        <CivicCard
          headerPrefix="// LOCAL CACHE"
          title="QUEUED BALLOT COMMITMENTS"
          shadow="md"
        >
          <div className="space-y-3">
            {/* Docket 1 */}
            <div className="p-4 bg-canvas border-2 border-ink space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display font-bold text-base uppercase text-ink">
                    2026 Sovereign Council Election
                  </h3>
                  <p className="font-mono text-xs text-ink-muted">
                    COMMITMENT HASH: 0x8a92...b4f1 // DOCKET #ELEC-01
                  </p>
                </div>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-amber-100 border border-amber-800 text-amber-900">
                  [QUEUED]
                </span>
              </div>
              <div className="font-mono text-[11px] text-ink-secondary border-t border-wire-subtle pt-2 flex items-center gap-2">
                <Lock size={12} className="text-civic-blue" />
                <span>HARDWARE-SEALED AES-256-GCM • TIMESTAMP: 14:02 UTC</span>
              </div>
            </div>

            {/* Docket 2 */}
            <div className="p-4 bg-canvas border-2 border-ink space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display font-bold text-base uppercase text-ink">
                    Municipal Energy Proposition 4B
                  </h3>
                  <p className="font-mono text-xs text-ink-muted">
                    COMMITMENT HASH: 0x3d11...f89c // DOCKET #PROP-04
                  </p>
                </div>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-amber-100 border border-amber-800 text-amber-900">
                  [QUEUED]
                </span>
              </div>
              <div className="font-mono text-[11px] text-ink-secondary border-t border-wire-subtle pt-2 flex items-center gap-2">
                <Lock size={12} className="text-civic-blue" />
                <span>HARDWARE-SEALED AES-256-GCM • TIMESTAMP: 14:18 UTC</span>
              </div>
            </div>
          </div>
        </CivicCard>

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
