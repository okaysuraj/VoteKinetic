import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Fingerprint, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

type SupportState = 'checking' | 'supported' | 'unsupported';

export const BiometricUnlock: React.FC = () => {
  const [support, setSupport] = useState<SupportState>('checking');
  const [detail, setDetail] = useState<string>('');

  const runCheck = async () => {
    setSupport('checking');
    setDetail('');
    try {
      if (
        typeof window === 'undefined' ||
        typeof window.PublicKeyCredential === 'undefined' ||
        typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !== 'function'
      ) {
        setSupport('unsupported');
        setDetail('WebAuthn platform authenticator API is not supported by this browser.');
        return;
      }

      const available = await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
      if (available) {
        setSupport('supported');
        setDetail('Platform authenticator detected. Because VoteKinetic authenticates sessions via Firebase Auth password credentials (no WebAuthn assertion endpoint is configured), please sign in with your email and password.');
      } else {
        setSupport('unsupported');
        setDetail('No biometric platform authenticator is available on this device. Use email and password sign-in.');
      }
    } catch (err: any) {
      setSupport('unsupported');
      setDetail(err?.message || 'Unable to check biometric capability.');
    }
  };

  useEffect(() => {
    runCheck();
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
                  ? 'AUTHENTICATOR DETECTED'
                  : support === 'checking'
                  ? 'CHECKING'
                  : 'PASSWORD REQUIRED'
              }
              size="sm"
            />
            <span className="font-mono text-[11px] text-ink-muted uppercase">WEBAUTHN STATUS</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
            BIOMETRIC UNLOCK
          </h1>
          <p className="font-sans text-sm text-ink-secondary leading-relaxed">
            Checks local WebAuthn platform authenticator support for this device.
          </p>
        </div>

        <CivicCard headerPrefix="// TERMINAL ACCESS" title="UNLOCK STATUS" shadow="lg" className="w-full text-center">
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

            <p className="font-mono text-xs text-ink-secondary leading-relaxed text-left p-3 bg-canvas border border-wire-subtle w-full">
              {detail || 'Checking WebAuthn platform authenticator support...'}
            </p>

            <div className="w-full space-y-3">
              <Link to="/login" className="block w-full">
                <BrutalistButton variant="civic" size="lg" fullWidth iconRight={<ArrowRight size={18} />}>
                  SIGN IN WITH PASSWORD
                </BrutalistButton>
              </Link>
              <BrutalistButton
                variant="secondary"
                size="sm"
                fullWidth
                onClick={runCheck}
                isLoading={support === 'checking'}
              >
                RE-CHECK CAPABILITY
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
