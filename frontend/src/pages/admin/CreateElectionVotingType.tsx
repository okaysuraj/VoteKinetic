import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { ArrowRight, ArrowLeft, Check, Vote, ListOrdered, CheckSquare2, X } from 'lucide-react';

const DRAFT_KEY = 'vk_election_draft';

function readDraft(): Record<string, any> {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export const CreateElectionVotingType: React.FC = () => {
  const navigate = useNavigate();
  const initialDraft = readDraft();
  const [selectedType, setSelectedType] = useState<'SINGLE_CHOICE' | 'MULTI_CHOICE' | 'RANKED'>(
    initialDraft.type === 'MULTI_CHOICE' || initialDraft.type === 'RANKED' || initialDraft.type === 'SINGLE_CHOICE'
      ? initialDraft.type
      : 'SINGLE_CHOICE'
  );

  const votingTypes = [
    {
      id: 'SINGLE_CHOICE' as const,
      name: 'Direct Plurality (Single Choice)',
      icon: <Vote size={22} />,
      code: 'CONSENSUS-FPTP-01',
      description: 'First-Past-The-Post. Voters select exactly one candidate. The candidate with the highest total tally wins.',
    },
    {
      id: 'RANKED' as const,
      name: 'Ranked-Choice Voting (IRV)',
      icon: <ListOrdered size={22} />,
      code: 'CONSENSUS-RCV-02',
      description: 'Instant-runoff rounds. Voters rank candidates in order of preference. Tally algorithm eliminates lowest candidates iteratively.',
    },
    {
      id: 'MULTI_CHOICE' as const,
      name: 'Approval / Multi-Choice Balloting',
      icon: <CheckSquare2 size={22} />,
      code: 'CONSENSUS-APPR-03',
      description: 'Multiple selections permitted. Electors vote for any candidate slates they deem acceptable.',
    },
  ];

  const handleNext = () => {
    const currentDraft = readDraft();
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ ...currentDraft, type: selectedType }));
    navigate('/admin/create-election/step-3');
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-ink text-paper px-2.5 py-1 font-bold">
              STEP 02 / 06
            </span>
            <span className="font-bold text-ink uppercase">
              CONSENSUS ALGORITHM SELECTION
            </span>
          </div>
          <Link to="/admin/dashboard" className="font-mono text-xs text-ink-muted hover:text-ink flex items-center gap-1">
            <X size={14} />
            <span>Cancel</span>
          </Link>
        </div>

        <CivicCard
          headerPrefix="// ALGORITHM REGISTRY"
          title="CHOOSE TABULATION ARCHITECTURE"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                Tabulation Mathematical Model
              </h2>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Select the algorithmic proof model used to calculate final ballot tallies and declare winning slates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {votingTypes.map((type) => {
                const isSelected = selectedType === type.id;
                return (
                  <div
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`border-2 p-5 transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-ink bg-zinc-100 shadow-brutal-sm -translate-x-0.5 -translate-y-0.5'
                        : 'border-wire-hairline bg-paper hover:border-ink hover:bg-canvas'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-9 h-9 border-2 border-ink flex items-center justify-center shrink-0 ${isSelected ? 'bg-ink text-paper' : 'bg-canvas text-ink'}`}>
                          {type.icon}
                        </div>
                        <div className={`w-6 h-6 border-2 border-ink flex items-center justify-center ${isSelected ? 'bg-ink text-paper' : 'bg-paper'}`}>
                          {isSelected && <Check size={14} strokeWidth={3} />}
                        </div>
                      </div>

                      <span className="font-mono text-[10px] text-ink-muted uppercase tracking-widest block mb-1">
                        {type.code}
                      </span>
                      <h3 className="font-display font-bold text-lg text-ink uppercase mb-2">
                        {type.name}
                      </h3>
                      <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                        {type.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-wire-hairline text-right">
                      <span className={`font-mono text-xs font-bold ${isSelected ? 'text-civic-blue' : 'text-ink-muted'}`}>
                        {isSelected ? '[SELECTED MODEL]' : '[CLICK TO CHOOSE]'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-6 border-t-2 border-ink flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link to="/admin/create-election/step-1" className="w-full sm:w-auto">
                <BrutalistButton variant="secondary" size="md" iconLeft={<ArrowLeft size={16} />} className="w-full sm:w-auto">
                  PREVIOUS STEP
                </BrutalistButton>
              </Link>

              <BrutalistButton
                variant="civic"
                size="md"
                onClick={handleNext}
                iconRight={<ArrowRight size={16} />}
                className="w-full sm:w-auto"
              >
                PROCEED TO SCHEDULE
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
