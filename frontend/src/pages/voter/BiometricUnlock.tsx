import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Fingerprint, CheckCircle2, ArrowRight, ShieldCheck, Key } from 'lucide-react';

export const BiometricUnlock: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [status, setStatus] = useState<'idle' | 'scanning' | 'verified'>('idle');

  const handleScan = () => {
    setStatus('scanning');
    setTimeout(() => {
      setStatus('verified');
      setTimeout(() => {
        navigate(id ? `/voter/elections/${id}/identity-verified` : '/dashboard');
      }, 700);
    }, 1200);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-md mx-auto px-4 md:px-8 py-12 md:py-16 w-full flex-grow flex flex-col gap-6">
        {/* Header Title Banner */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="live" label="HARDWARE ENCLAVE" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">SECURE SESSION UNLOCK</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
            DEVICE UNLOCK
          </h1>
          <p className="font-sans text-sm text-ink-secondary leading-relaxed">
            Touch device biometric sensor to release your blinded voter signature.
          </p>
        </div>

        {/* Civic Card */}
        <CivicCard
          headerPrefix="// TERMINAL ACCESS"
          title="BIOMETRIC VERIFICATION"
          shadow="lg"
          className="w-full text-center"
        >
          <div className="space-y-6 flex flex-col items-center">
            {/* Fingerprint Sensor Graphic */}
            <div className={`w-24 h-24 border-2 border-ink flex items-center justify-center transition-all ${
              status === 'verified'
                ? 'bg-emerald-100 text-emerald-900 border-emerald-800'
                : 'bg-canvas text-ink'
            }`}>
              {status === 'verified' ? (
                <CheckCircle2 size={48} strokeWidth={2.5} className="text-emerald-700" />
              ) : (
                <Fingerprint size={48} strokeWidth={1.5} className={status === 'scanning' ? 'animate-pulse text-civic-blue' : ''} />
              )}
            </div>

            <div className="space-y-1">
              <span className="font-display font-bold text-lg text-ink uppercase">
                {status === 'verified'
                  ? "SIGNATURE AUTHENTICATED"
                  : status === 'scanning'
                  ? "CHALLENGING HARDWARE ENCLAVE..."
                  : "PROMPT BIOMETRIC KEY"}
              </span>
              <p className="font-mono text-xs text-ink-secondary">
                {status === 'verified' ? "REDIRECTING TO VOTING STATION..." : "TOUCH FINGERPRINT OR USE FACIAL SENSOR"}
              </p>
            </div>

            {status !== 'verified' && (
              <BrutalistButton
                variant="civic"
                size="lg"
                className="w-full"
                onClick={handleScan}
                isLoading={status === 'scanning'}
                iconRight={<ArrowRight size={18} />}
              >
                TOUCH TO UNLOCK
              </BrutalistButton>
            )}

            <div className="pt-2 border-t border-wire-hairline w-full flex justify-between items-center text-xs font-mono text-ink-muted">
              <Link to="/login" className="text-ink hover:underline font-bold">
                [USE PASSPHRASE INSTEAD]
              </Link>
              <span>SESSION TIMEOUT: 15:00</span>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
