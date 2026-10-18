// Electoral Measure Specification and Ballot Detail View.

import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { CivicCard } from '../components/ui/CivicCard';
import { StatusStamp } from '../components/ui/StatusStamp';
import { ArrowRight, Calendar, ShieldCheck, Scale, Bell, Check, Lock } from 'lucide-react';

/**
 * ElectionDetails component rendering official docket specifications and voting entry points.
 */
export const ElectionDetails: React.FC = () => {

  const { id } = useParams();
  const [reminderSet, setReminderSet] = useState(false);

  const handleReminder = () => {
    setReminderSet(true);
    setTimeout(() => {
      setReminderSet(false);
    }, 3000);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/voter/elections" className="hover:text-ink hover:underline">
            BALLOT REGISTRY
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase truncate">
            ELECTION #{id || 'ELE-2026-01'}
          </span>
        </div>

        {/* Master Specification Card */}
        <CivicCard
          headerPrefix="// SPECIFICATION DOCKET"
          title={`ELECTORAL MEASURE #${id || '01'}`}
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b-2 border-ink pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <StatusStamp status="live" label="POLLS ACTIVE" size="sm" />
                  <span className="font-mono text-xs text-ink-muted">PRECINCT: MUNICIPAL #04</span>
                </div>
                <h1 className="font-display font-extrabold text-2xl md:text-4xl text-ink uppercase tracking-tight">
                  2026 Institutional General Assembly
                </h1>
              </div>

              <div className="p-3 bg-canvas border border-wire-subtle text-left sm:text-right shrink-0">
                <span className="font-mono text-[10px] text-ink-muted uppercase tracking-widest block">
                  QUORUM THRESHOLD
                </span>
                <span className="font-mono font-bold text-base text-ink">
                  50% + 1 (MAJORITY)
                </span>
              </div>
            </div>

            <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
              Official general election for the constitutional oversight council and institutional board of trustees. Eligible accredited voters are entitled to cast exactly one encrypted ballot.
            </p>

            {/* Specifications Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 bg-canvas border border-wire-subtle space-y-2">
                <span className="font-bold uppercase text-ink flex items-center gap-2">
                  <Calendar size={14} />
                  Voting Window
                </span>
                <div className="text-ink-secondary space-y-1">
                  <div>OPENS: 2026-09-15 · 08:00 UTC</div>
                  <div>CLOSES: 2026-09-22 · 20:00 UTC</div>
                </div>
              </div>

              <div className="p-4 bg-canvas border border-wire-subtle space-y-2">
                <span className="font-bold uppercase text-ink flex items-center gap-2">
                  <Scale size={14} />
                  Consensus Mechanics
                </span>
                <div className="text-ink-secondary space-y-1">
                  <div>METHOD: DIRECT PLURALITY</div>
                  <div>VERIFICATION: MERKLE TREE ROOT PROOF</div>
                </div>
              </div>

              <div className="p-4 bg-canvas border border-wire-subtle space-y-2">
                <span className="font-bold uppercase text-ink flex items-center gap-2">
                  <Lock size={14} />
                  Voter Privacy Protocol
                </span>
                <div className="text-ink-secondary space-y-1">
                  <div>CIPHER: ASYMMETRIC ED25519</div>
                  <div>BALLOT SEAL: BLINDED AT EDGE</div>
                </div>
              </div>

              <div className="p-4 bg-canvas border border-wire-subtle space-y-2">
                <span className="font-bold uppercase text-ink flex items-center gap-2">
                  <ShieldCheck size={14} />
                  Audit Specifications
                </span>
                <div className="text-ink-secondary space-y-1">
                  <div>OBSERVERS: INDEPENDENT CIVIC WITNESSES</div>
                  <div>TALLY AUDIT: PUBLIC MERKLE HEAD</div>
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="pt-6 border-t-2 border-ink flex flex-col sm:flex-row items-center justify-between gap-4">
              <BrutalistButton
                variant="secondary"
                size="lg"
                onClick={handleReminder}
                iconLeft={reminderSet ? <Check size={16} className="text-civic-green" /> : <Bell size={16} />}
                className="w-full sm:w-auto"
              >
                {reminderSet ? "TIMELINE REMINDER LOGGED" : "LOG POLL REMINDER"}
              </BrutalistButton>

              <Link to={`/voter/ballot/${id || 'elec-01'}`} className="w-full sm:w-auto">
                <BrutalistButton
                  variant="civic"
                  size="lg"
                  iconRight={<ArrowRight size={18} />}
                  className="w-full sm:w-auto"
                >
                  OPEN OFFICIAL BALLOT
                </BrutalistButton>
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
