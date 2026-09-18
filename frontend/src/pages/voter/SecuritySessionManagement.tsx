import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Smartphone, Laptop, ShieldCheck, Key, Lock, LogOut, CheckCircle2, ShieldAlert } from 'lucide-react';

export const SecuritySessionManagement: React.FC = () => {
  const navigate = useNavigate();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [revokedNotice, setRevokedNotice] = useState(false);

  const handleRevokeAll = () => {
    setRevokedNotice(true);
    setTimeout(() => setRevokedNotice(false), 3000);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Header Title Banner */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="live" label="ENCLAVE INTEGRITY: HIGH" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">PROTOCOL SEC-KEY-09</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            SECURITY & SESSIONS
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Manage authenticated hardware enclaves, cryptographic signing tokens, and active voter sessions.
          </p>
        </div>

        {revokedNotice && (
          <div className="p-4 bg-emerald-100 border-2 border-emerald-800 text-emerald-900 font-mono text-xs flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>ALL DISPERSED SESSIONS REVOKED. ACTIVE HARDWARE PASSKEYS REMAIN ISOLATED.</span>
          </div>
        )}

        {/* 2-Column Bento: Active Devices & Security Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Active Devices */}
          <CivicCard
            headerPrefix="// ENCLAVE REGISTRY"
            title="AUTHENTICATED DEVICES"
            shadow="md"
          >
            <div className="space-y-4">
              {/* Primary Active Device */}
              <div className="p-4 bg-canvas border-2 border-ink space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 border border-ink bg-paper flex items-center justify-center text-ink shrink-0">
                      <Smartphone size={20} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm uppercase text-ink">
                        Primary Mobile Enclave
                      </h4>
                      <p className="font-mono text-[11px] text-ink-muted">
                        FIPS 140-3 LEVEL 3 • THIS DEVICE
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-emerald-100 border border-emerald-800 text-emerald-800">
                    [ACTIVE]
                  </span>
                </div>
                <div className="font-mono text-[11px] text-ink-secondary border-t border-wire-subtle pt-2 flex justify-between">
                  <span>LAST ACTIVE: JUST NOW</span>
                  <span>IP: 192.0.2.14</span>
                </div>
              </div>

              {/* Secondary Authorized Hardware */}
              <div className="p-4 bg-canvas border border-wire-subtle space-y-3 opacity-80">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 border border-ink bg-paper flex items-center justify-center text-ink shrink-0">
                      <Laptop size={20} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm uppercase text-ink">
                        Workstation Browser
                      </h4>
                      <p className="font-mono text-[11px] text-ink-muted">
                        CHROME 124 (MACOS) • HARDWARE KEY
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-neutral-200 text-neutral-800">
                    IDLE
                  </span>
                </div>
                <div className="font-mono text-[11px] text-ink-secondary border-t border-wire-subtle pt-2 flex justify-between">
                  <span>LAST ACTIVE: 4 HOURS AGO</span>
                  <span>PARIS, FR</span>
                </div>
              </div>
            </div>
          </CivicCard>

          {/* Security Controls */}
          <CivicCard
            headerPrefix="// ACCESS POLICIES"
            title="AUTHENTICATION POLICIES"
            shadow="md"
          >
            <div className="space-y-4">
              {/* Toggle 1: 2-Factor Auth */}
              <div className="p-4 bg-canvas border-2 border-ink flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Key size={16} className="text-civic-blue" />
                    <span className="font-display font-bold text-sm uppercase text-ink">
                      Dual-Factor Cryptography
                    </span>
                  </div>
                  <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                    Require TOTP authentication token alongside sovereign passphrase.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                  className={`w-14 h-7 border-2 border-ink transition-colors relative flex items-center px-0.5 ${
                    twoFactorEnabled ? 'bg-ink text-paper' : 'bg-neutral-200 text-ink'
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-paper border border-ink transition-transform ${
                      twoFactorEnabled ? 'translate-x-7 bg-white' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Toggle 2: Biometrics */}
              <div className="p-4 bg-canvas border-2 border-ink flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-emerald-700" />
                    <span className="font-display font-bold text-sm uppercase text-ink">
                      Hardware Biometrics
                    </span>
                  </div>
                  <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                    Authorize local device biometric enclave (WebAuthn / TouchID).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBiometricEnabled(!biometricEnabled)}
                  className={`w-14 h-7 border-2 border-ink transition-colors relative flex items-center px-0.5 ${
                    biometricEnabled ? 'bg-ink text-paper' : 'bg-neutral-200 text-ink'
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-paper border border-ink transition-transform ${
                      biometricEnabled ? 'translate-x-7 bg-white' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </CivicCard>
        </div>

        {/* Global Session Revocation Block */}
        <div className="p-5 bg-paper border-2 border-ink shadow-brutal flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert size={20} className="text-civic-red shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-sm uppercase text-ink">
                Emergency Session Evacuation
              </h3>
              <p className="font-sans text-xs text-ink-secondary mt-0.5 leading-relaxed">
                Immediately invalidate all active cookies, bearer tokens, and session credentials on all other terminals.
              </p>
            </div>
          </div>
          <BrutalistButton
            variant="danger"
            size="md"
            onClick={handleRevokeAll}
            icon={<LogOut size={16} />}
            className="shrink-0 w-full sm:w-auto"
          >
            REVOKE ALL SESSIONS
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
