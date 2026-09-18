import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowUp, ArrowDown, ArrowRight, ShieldCheck, ListOrdered, CheckCircle2 } from 'lucide-react';

export const RankedChoiceOrdering: React.FC = () => {
  const navigate = useNavigate();
  const { electionId } = useParams();

  const [candidates, setCandidates] = useState([
    {
      id: 'c1',
      name: 'Dr. Helena Vance',
      party: 'Infrastructure & Digital Rights Party',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop'
    },
    {
      id: 'c2',
      name: 'Marcus Thorne',
      party: 'Liberty Front',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop'
    },
    {
      id: 'c3',
      name: 'Dr. Julian Thorne',
      party: 'Progressive Alliance',
      imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop'
    }
  ]);

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newCandidates = [...candidates];
    const temp = newCandidates[index - 1];
    newCandidates[index - 1] = newCandidates[index];
    newCandidates[index] = temp;
    setCandidates(newCandidates);
  };

  const moveDown = (index: number) => {
    if (index === candidates.length - 1) return;
    const newCandidates = [...candidates];
    const temp = newCandidates[index + 1];
    newCandidates[index + 1] = newCandidates[index];
    newCandidates[index] = temp;
    setCandidates(newCandidates);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Step Indicator Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2">
            <span className="bg-ink text-paper font-mono text-xs font-bold px-2 py-0.5">
              BALLOT STEP 02 / 03
            </span>
            <span className="font-mono text-xs text-ink-muted uppercase">
              RANKED-CHOICE TABULATION (IRV)
            </span>
          </div>
          <StatusStamp status="live" label="BALLOT UNLOCKED" size="sm" />
        </div>

        {/* Header Title Banner */}
        <div className="text-left space-y-2">
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            RANK YOUR CHOICES
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Order candidates by personal preference. If your 1st choice is eliminated during instant-runoff rounds, your ballot transfers to Rank 2.
          </p>
        </div>

        {/* Official Docket Container */}
        <CivicCard
          headerPrefix="// BALLOT FORM RCV-01"
          title="OFFICIAL RANKED DOSSIER SLATE"
          shadow="lg"
          className="w-full"
        >
          <div className="space-y-4">
            <div className="p-3 bg-canvas border border-wire-subtle text-xs font-mono text-ink-secondary flex items-center gap-2">
              <ListOrdered size={16} className="text-civic-blue shrink-0" />
              <span>Use mechanical directional arrows to adjust priority hierarchy. Rank 1 receives primary weight.</span>
            </div>

            {/* Candidates Reorderable Slate */}
            <div className="space-y-3">
              {candidates.map((candidate, idx) => {
                const isFirst = idx === 0;
                return (
                  <div
                    key={candidate.id}
                    className={`bg-paper border-2 border-ink p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                      isFirst ? 'shadow-brutal bg-amber-50/20' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Priority Rank Indicator */}
                      <div
                        className={`w-10 h-10 border-2 border-ink flex items-center justify-center font-mono font-bold text-sm shrink-0 ${
                          isFirst ? 'bg-ink text-paper' : 'bg-canvas text-ink'
                        }`}
                      >
                        #{idx + 1}
                      </div>

                      {/* Candidate Avatar */}
                      <div className="w-12 h-12 border-2 border-ink bg-canvas overflow-hidden shrink-0">
                        <img
                          className="w-full h-full object-cover"
                          src={candidate.imageUrl}
                          alt={candidate.name}
                        />
                      </div>

                      {/* Candidate Credentials */}
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display font-bold text-base uppercase text-ink">
                            {candidate.name}
                          </h3>
                          {isFirst && (
                            <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 bg-emerald-100 border border-emerald-800 text-emerald-800 uppercase">
                              PRIMARY
                            </span>
                          )}
                        </div>
                        <p className="font-sans text-xs text-ink-secondary">
                          {candidate.party}
                        </p>
                      </div>
                    </div>

                    {/* Mechanical Move Controls */}
                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={() => moveUp(idx)}
                        disabled={idx === 0}
                        aria-label="Move candidate up"
                        className="p-2 border-2 border-ink bg-canvas hover:bg-paper disabled:opacity-30 disabled:pointer-events-none active:translate-x-[1px] active:translate-y-[1px] transition-all"
                      >
                        <ArrowUp size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveDown(idx)}
                        disabled={idx === candidates.length - 1}
                        aria-label="Move candidate down"
                        className="p-2 border-2 border-ink bg-canvas hover:bg-paper disabled:opacity-30 disabled:pointer-events-none active:translate-x-[1px] active:translate-y-[1px] transition-all"
                      >
                        <ArrowDown size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Button */}
            <div className="pt-4 border-t-2 border-ink">
              <BrutalistButton
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => navigate(`/voter/review/${electionId || 'elec-2026-01'}`, { state: { candidate: candidates[0] } })}
                icon={<ArrowRight size={18} />}
              >
                PROCEED TO CRYPTOGRAPHIC REVIEW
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
