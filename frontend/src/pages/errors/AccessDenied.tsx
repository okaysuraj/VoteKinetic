import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ShieldAlert, ArrowLeft, Key, Lock } from 'lucide-react';

export const AccessDenied: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="closed" label="ERROR 403: FORBIDDEN" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">CLEARANCE DEFICIT</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              ACCESS RESTRICTED
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Your accredited cryptographic credentials do not possess the authorization tier required for this terminal.
            </p>
          </div>

          {/* Civic Card */}
          <CivicCard
            headerPrefix="// PERMISSION FAULT"
            title="SECURITY BARRIER ATTESTATION"
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-6">
              <div className="border-b-2 border-ink pb-5 flex items-start gap-4">
                <div className="w-12 h-12 border-2 border-ink bg-red-100 text-red-900 flex items-center justify-center shrink-0">
                  <Lock size={24} />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display font-bold text-lg uppercase text-ink">
                    Tier Violation Detected
                  </h2>
                  <p className="font-mono text-xs text-ink-muted">
                    SESSION CLEARANCE: VOTER // REQUIRED: ADMIN / OBSERVER
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-canvas border border-wire-subtle text-xs font-mono text-ink-secondary leading-relaxed flex items-start gap-2.5">
                <ShieldAlert size={16} className="text-civic-red shrink-0 mt-0.5" />
                <span>
                  This access attempt has been noted in the immutable audit log. To administer elections, request an administrator keypair from your electoral board.
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => navigate('/dashboard')}
                  icon={<ArrowLeft size={16} />}
                >
                  RETURN TO ELECTOR DASHBOARD
                </BrutalistButton>
                <BrutalistButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => navigate('/login')}
                  icon={<Key size={16} />}
                >
                  AUTHENTICATE OTHER CREDENTIAL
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
