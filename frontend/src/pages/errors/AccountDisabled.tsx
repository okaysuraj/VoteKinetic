import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { UserX, ShieldAlert, ArrowLeft, Mail } from 'lucide-react';

export const AccountDisabled: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="closed" label="CREDENTIAL FROZEN" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">ROSTER STATUS: HOLD</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              ACCOUNT SUSPENDED
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              This citizen identity has been placed on administrative hold by the sovereign electoral commission.
            </p>
          </div>

          {/* Civic Card */}
          <CivicCard
            headerPrefix="// ENROLLMENT DISPUTE"
            title="CREDENTIAL HOLD RECORD"
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-6">
              <div className="border-b-2 border-ink pb-5 flex items-start gap-4">
                <div className="w-12 h-12 border-2 border-ink bg-red-100 text-red-900 flex items-center justify-center shrink-0">
                  <UserX size={24} />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display font-bold text-lg uppercase text-ink">
                    Roster Disqualification
                  </h2>
                  <p className="font-mono text-xs text-ink-muted">
                    HOLD ID: #DIS-99201 // JURISDICTION: DIST-04
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-canvas border border-wire-subtle text-xs font-mono text-ink-secondary leading-relaxed flex items-start gap-2.5">
                <ShieldAlert size={16} className="text-civic-red shrink-0 mt-0.5" />
                <span>
                  Voting tokens cannot be generated while an accreditation challenge is active. Present physical identity credentials at your local municipal clerk.
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => navigate('/login')}
                  icon={<ArrowLeft size={16} />}
                >
                  RETURN TO LOGIN TERMINAL
                </BrutalistButton>
                <BrutalistButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => alert('Opening sovereign clerk support dispatch...')}
                  icon={<Mail size={16} />}
                >
                  APPEAL DISQUALIFICATION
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
