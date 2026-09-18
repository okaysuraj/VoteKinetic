import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Fingerprint, ArrowRight, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';

export const BiometricSetup: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isEnabling, setIsEnabling] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleEnable = () => {
    setIsEnabling(true);
    setTimeout(() => {
      setIsEnabling(false);
      setIsSuccess(true);
      setTimeout(() => {
        navigate(id ? `/voter/voting-token/${id}` : '/voter/dashboard');
      }, 1000);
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
            <span className="font-mono text-[11px] text-ink-muted uppercase">FIPS 140-3 LEVEL 3</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
            HARDWARE BIOMETRICS
          </h1>
          <p className="font-sans text-sm text-ink-secondary leading-relaxed">
            Bind your physical device biometric enclave (WebAuthn / FIDO2) to sign blinded voter tokens.
          </p>
        </div>

        {/* Civic Card */}
        <CivicCard
          headerPrefix="// KEY ENCLAVE"
          title="BIOMETRIC CERTIFICATION"
          shadow="lg"
          className="w-full text-center"
        >
          <div className="space-y-6 flex flex-col items-center">
            {/* Fingerprint / Enclave Sensor Graphic */}
            <div className={`w-24 h-24 border-2 border-ink flex items-center justify-center transition-all ${
              isSuccess ? 'bg-emerald-100 text-emerald-900 border-emerald-800' : 'bg-canvas text-ink'
            }`}>
              {isSuccess ? (
                <CheckCircle2 size={48} strokeWidth={2.5} className="text-emerald-700" />
              ) : (
                <Fingerprint size={48} strokeWidth={1.5} className={isEnabling ? 'animate-pulse text-civic-blue' : ''} />
              )}
            </div>

            <div className="space-y-1">
              <span className="font-display font-bold text-lg text-ink uppercase">
                {isSuccess ? "ENCLAVE KEY BONDED" : isEnabling ? "EXCHANGING HARDWARE KEYS..." : "TOUCH SENSOR TO BIND"}
              </span>
              <p className="font-mono text-xs text-ink-secondary">
                {isSuccess 
                  ? "DEVICE SIGNATURE CONFIRMED" 
                  : "RAW BIOMETRIC DATA NEVER LEAVES SECURE HARDWARE"}
              </p>
            </div>

            {!isSuccess && (
              <BrutalistButton
                variant="civic"
                size="lg"
                className="w-full"
                onClick={handleEnable}
                isLoading={isEnabling}
                iconRight={<ArrowRight size={18} />}
              >
                AUTHORIZE HARDWARE KEY
              </BrutalistButton>
            )}

            <div className="pt-2 border-t border-wire-hairline w-full flex justify-between items-center text-xs font-mono text-ink-muted">
              <span>CIPHER: ECDSA P-256</span>
              <Link to="/voter/dashboard" className="text-ink hover:underline font-bold">
                [SKIP TO TERMINAL]
              </Link>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
