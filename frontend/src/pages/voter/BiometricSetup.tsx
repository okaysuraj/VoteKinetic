import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Fingerprint, CheckCircle2, AlertTriangle, ArrowLeft } from 'lucide-react';

type SupportState = 'checking' | 'supported' | 'unsupported';

export const BiometricSetup: React.FC = () => {
  const navigate = useNavigate();
  const [support, setSupport] = useState<SupportState>('checking');
  const [detail, setDetail] = useState<string>('');

  const runCapabilityCheck = async () => {
    setSupport('checking');
    setDetail('');
    try {
      if (
        typeof window === 'undefined' ||
        typeof window.PublicKeyCredential === 'undefined' ||
        typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !== 'function'
      ) {
        setSupport('unsupported');
        setDetail('This browser does not expose WebAuthn platform authenticator capability checks.');
        return;
      }

      const available = await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
      if (available) {
        setSupport('supported');
        setDetail('This device reports a platform authenticator (e.g., Touch ID, Face ID, Windows Hello). Server-side WebAuthn passkey registration is not yet enabled on the backend.');
      } else {
        setSupport('unsupported');
        setDetail('No user-verifying platform authenticator was detected on this device or browser.');
      }
    } catch (err: any) {
      setSupport('unsupported');
      setDetail(err?.message || 'Unable to query platform authenticator availability.');
    }
  };

  useEffect(() => {
    runCapabilityCheck();
  }, []);

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-md mx-auto px-4 md:px-8 py-12 md:py-16 w-full flex-grow flex flex-col gap-6">
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp
              status={support === 'supported' ? 'active' : support === 'checking' ? 'pending' : 'neutral'}
              label={
                support === 'supported'
                  ? 'DEVICE CAPABLE'
                  : support === 'checking'
                  ? 'CHECKING'
                  : 'NOT AVAILABLE'
              }
              size="sm"
            />
            <span className="font-mono text-[11px] text-ink-muted uppercase">WEBAUTHN CHECK</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
            BIOMETRIC CAPABILITY
          </h1>
          <p className="font-sans text-sm text-ink-secondary leading-relaxed">
            Checks whether your current browser and device expose a WebAuthn platform authenticator.
          </p>
        </div>

        <CivicCard headerPrefix="// CAPABILITY" title="PLATFORM AUTHENTICATOR" shadow="lg" className="w-full text-center">
          <div className="space-y-6 flex flex-col items-center">
            <div
              className={`w-24 h-24 border-2 border-ink flex items-center justify-center ${
                support === 'supported'
                  ? 'bg-emerald-100 text-emerald-900 border-emerald-800'
                  : support === 'unsupported'
                  ? 'bg-amber-50 text-amber-900 border-amber-700'
                  : 'bg-canvas text-ink'
              }`}
            >
              {support === 'supported' ? (
                <CheckCircle2 size={44} strokeWidth={2.5} className="text-emerald-700" />
              ) : support === 'unsupported' ? (
                <AlertTriangle size={44} strokeWidth={2} className="text-amber-700" />
              ) : (
                <Fingerprint size={44} strokeWidth={1.5} className="animate-pulse text-civic-blue" />
              )}
            </div>

            <div className="space-y-2">
              <span className="font-display font-bold text-lg text-ink uppercase block">
                {support === 'checking'
                  ? 'CHECKING DEVICE...'
                  : support === 'supported'
                  ? 'AUTHENTICATOR DETECTED'
                  : 'UNAVAILABLE ON THIS DEVICE'}
              </span>
              <p className="font-mono text-xs text-ink-secondary leading-relaxed text-left p-3 bg-canvas border border-wire-subtle">
                {detail || 'Running WebAuthn platform authenticator check...'}
              </p>
            </div>

            <div className="w-full space-y-3">
              <BrutalistButton
                variant="secondary"
                size="md"
                fullWidth
                onClick={runCapabilityCheck}
                isLoading={support === 'checking'}
              >
                RE-CHECK DEVICE
              </BrutalistButton>
              <BrutalistButton
                variant="primary"
                size="md"
                fullWidth
                onClick={() => navigate('/voter/security')}
                iconLeft={<ArrowLeft size={16} />}
              >
                BACK TO SECURITY
              </BrutalistButton>
            </div>

            <div className="pt-2 border-t border-wire-hairline w-full flex justify-between items-center text-xs font-mono text-ink-muted">
              <span>API: WebAuthn</span>
              <Link to="/voter/dashboard" className="text-ink hover:underline font-bold">
                [DASHBOARD]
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
