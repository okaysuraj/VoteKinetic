import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useElection } from '../../hooks/useElections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Lock, BarChart3, Receipt, ArrowLeft, ShieldCheck } from 'lucide-react';

export const ElectionClosed: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { election } = useElection(id || '');

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-16 flex flex-col gap-6">
        {/* Header Title Banner */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="closed" label="POLLS SEALED" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">DOCKET COMPLETE</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            POLLS ARE NOW CLOSED
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            The active voting window for <span className="font-bold text-ink">{election?.title || '2026 Sovereign Council Ballot'}</span> has concluded. The cryptographic ballot box is sealed.
          </p>
        </div>

        {/* Telemetry Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <CivicCard
            headerPrefix="// PARTICIPATION"
            title="REGISTERED TURNOUT"
            shadow="sm"
          >
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="font-display font-extrabold text-4xl text-ink">87.4%</span>
                <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 border border-emerald-800">
                  QUORUM MET
                </span>
              </div>
              <div className="w-full h-3 border border-ink bg-canvas p-0.5">
                <div className="bg-ink h-full" style={{ width: '87.4%' }} />
              </div>
              <p className="font-mono text-[11px] text-ink-muted">
                14,892 / 17,040 VERIFIED VOTERS PARTICIPATED
              </p>
            </div>
          </CivicCard>

          <CivicCard
            headerPrefix="// AUDIT PHASE"
            title="CONSENSUS STATUS"
            shadow="sm"
          >
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="font-display font-extrabold text-4xl text-ink">TALLYING</span>
                <span className="font-mono text-xs font-bold text-civic-blue bg-blue-50 px-2 py-0.5 border border-blue-200">
                  SHUFFLE & DECRYPT
                </span>
              </div>
              <div className="p-2.5 bg-canvas border border-wire-subtle font-mono text-[11px] text-ink-secondary">
                ZK-SNARK proof verification in progress across 16 independent witness nodes.
              </div>
            </div>
          </CivicCard>
        </div>

        {/* Actions Card */}
        <div className="p-6 bg-paper border-2 border-ink shadow-brutal flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <h3 className="font-display font-bold text-lg uppercase text-ink">
              Verify Your Cast Ballot
            </h3>
            <p className="font-sans text-xs text-ink-secondary leading-relaxed">
              If you cast a vote in this election, your perforated receipt hash is permanently anchored in the Merkle audit tree.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto shrink-0">
            <BrutalistButton
              variant="primary"
              size="md"
              onClick={() => navigate(`/voter/receipt/${id || 'elec-2026-01'}`)}
              icon={<Receipt size={16} />}
              className="w-full sm:w-auto"
            >
              INSPECT RECEIPT
            </BrutalistButton>
            <BrutalistButton
              variant="outline"
              size="md"
              onClick={() => navigate('/voter/elections')}
              icon={<ArrowLeft size={16} />}
              className="w-full sm:w-auto"
            >
              ALL BALLOTS
            </BrutalistButton>
          </div>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
